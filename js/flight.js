// "Sen uçur": gün batımında vadi parkuru. Arazi yüksekliği hem GPU'da hem JS'te aynı formülle hesaplanır.
import * as THREE from 'three';
import {clamp,lerp} from './util.js';
import {makeJet} from './jet.js';
import {cockpit as makeCockpit} from './cockpit.js';

const GATES=14,GAP=520,START=-500,END=(GATES)*GAP+500,RAD=36;
const cx=z=>230*Math.sin(z*.0011)+120*Math.sin(z*.0026+1);
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export function ground(x,z){
  const d=Math.abs(x-cx(z)),w=sstep(60,430,d);
  const r=1-Math.abs(Math.sin(x*.0061+1.3*Math.sin(z*.0037))),q=1-Math.abs(Math.sin(z*.0083+1.1*Math.sin(x*.0049)+2));
  return w*(95+190*r*q+120*r+26*Math.sin(x*.021+z*.013)+11*Math.sin(x*.047-z*.039))+1.6*Math.sin(x*.05)*Math.sin(z*.043)-2;
}
const HGLSL=`float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float H(vec2 p){float x=p.x,z=p.y;float c=230.*sin(z*.0011)+120.*sin(z*.0026+1.);float w=ss(60.,430.,abs(x-c));
 float r=1.-abs(sin(x*.0061+1.3*sin(z*.0037))),q=1.-abs(sin(z*.0083+1.1*sin(x*.0049)+2.));
 return w*(95.+190.*r*q+120.*r+26.*sin(x*.021+z*.013)+11.*sin(x*.047-z*.039))+1.6*sin(x*.05)*sin(z*.043)-2.;}`;
const SUN=new THREE.Vector3(-.42,.2,.88).normalize();
const SKY=`vec3 sky(vec3 d,vec3 s){float h=max(d.y,0.);vec3 c=mix(vec3(.86,.40,.17),vec3(.30,.22,.34),smoothstep(0.,.22,h));c=mix(c,vec3(.035,.06,.15),smoothstep(.12,.75,h));float m=max(dot(d,s),0.);return c+vec3(1.,.5,.18)*pow(m,9.)*.55+vec3(1.,.75,.4)*pow(m,90.)*.8;}`;

export function flight(low,env){
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(58,1,.06,9000);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(7000,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{s:{value:SUN}},vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;uniform vec3 s;${SKY}void main(){vec3 n=normalize(d);vec3 c=sky(n,s);c+=vec3(8.,5.5,3.)*smoothstep(.9993,.9997,dot(n,s));gl_FragColor=vec4(c,1.);}`}));S.add(sky);
  const CELL=low?30:22,NX=low?110:170,NZ=low?140:230,geo=new THREE.PlaneGeometry(NX*CELL,NZ*CELL,NX,NZ);geo.rotateX(-Math.PI/2);
  const tm=new THREE.ShaderMaterial({uniforms:{off:{value:new THREE.Vector2()},s:{value:SUN},eye:{value:new THREE.Vector3()},t:{value:0}},
    vertexShader:`uniform vec2 off;varying vec3 w;${HGLSL}void main(){vec2 p=position.xz+off;w=vec3(p.x,max(H(p),0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader:`varying vec3 w;uniform vec3 s,eye;uniform float t;${HGLSL}${SKY}
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      void main(){vec2 p=w.xz;float e=5.,h=H(p);vec3 n=normalize(vec3(H(p-vec2(e,0.))-H(p+vec2(e,0.)),2.*e,H(p-vec2(0.,e))-H(p+vec2(0.,e))));
      float dist=length(eye-w),nr=exp(-dist*.0045),nm=exp(-dist*.0014);vec2 q=p+vec2(w.y*.83,-w.y*.71);float g=n2(q*.09)*.25+mix(.15,n2(q*.5)*.3,nm)+mix(.225,n2(q*2.1)*.22+n2(q*6.3)*.23,nr);g=clamp((g-.5)*1.7+.5,0.,1.);n=normalize(n+vec3(n2(q*.25)-.5,0.,n2(q*.25+9.)-.5)*.5*nm+vec3(n2(q*1.3+3.)-.5,0.,n2(q*1.3+7.)-.5)*.75*nr+vec3(n2(q*4.+3.)-.5,0.,n2(q*4.+7.)-.5)*.5*nr);vec3 v=normalize(eye-w);vec3 c;
      if(h<.0){vec3 wn=normalize(vec3((n2(p*.07+t*.5)-.5)*.04+(n2(p*vec2(.5,1.1)+t*1.3)-.5)*.10*nm+(n2(p*vec2(2.1,3.7)-t*2.)-.5)*.12*nr,1.,(n2(p*.07-t*.4+4.)-.5)*.04+(n2(p*vec2(.9,.6)-t*1.1+5.)-.5)*.10*nm));vec3 r=reflect(-v,wn);r.y=abs(r.y);float f=.12+.88*pow(1.-max(dot(v,wn),0.),4.);c=mix(vec3(.01,.02,.03),sky(r,s),f);c+=vec3(3.,1.6,.7)*pow(max(dot(r,s),0.),260.);}
      else{vec3 rock=mix(vec3(.20,.13,.10),vec3(.34,.24,.18),g),grass=mix(vec3(.065,.075,.035),vec3(.12,.11,.05),g),snow=vec3(.75,.78,.85);
      c=mix(rock,grass,smoothstep(.62,.86,n.y)*(1.-smoothstep(150.,240.,h+g*50.)));c*=.82+.18*smoothstep(.3,.6,fract(h*.045+g*.35));c=mix(c,snow,smoothstep(255.,330.,h+g*55.)*smoothstep(.45,.75,n.y));
      float l=max(dot(n,s),0.);c=c*(vec3(2.5,1.35,.72)*l+vec3(.20,.24,.40)*(.55+.45*n.y)+vec3(.26,.13,.07)*max(-n.z,0.)*.5);}
      vec3 hz=sky(normalize(vec3(-v.x,.03,-v.z)),s);c=mix(c,hz*.92,1.-exp(-pow(dist*.00036,1.5)));gl_FragColor=vec4(c,1.);}`});
  const land=new THREE.Mesh(geo,tm);land.frustumCulled=false;S.add(land);
  S.add(new THREE.HemisphereLight('#7f8fc0','#5a3a26',.9));const sun=new THREE.DirectionalLight('#ffb070',3.4);sun.position.copy(SUN);S.add(sun);const back=new THREE.DirectionalLight('#8fa6dd',.9);back.position.set(.4,.6,-1);S.add(back);
  const f16=makeJet({gear:false,tanks:false,bombs:false,flame:true});let jet=f16;jet.rotation.order='YXZ';S.add(jet);
  // uçak türleri: hız aralığı (m/sn), art yakıcı katkısı, takip kamerası uzaklığı, burun/pilot kamerası yeri
  const TIP={F16:{v0:190,mn:130,mx:255,ab:85,d:21},KAAN:{v0:200,mn:140,mx:270,ab:95,d:25,goz:[0,1.62,5.4]},HURJET:{v0:175,mn:120,mx:230,ab:70,d:18,goz:[0,1.32,2.8]},HURKUS:{v0:110,mn:75,mx:150,ab:0,d:16,goz:[0,1.48,.6]},
    KIZILELMA:{v0:170,mn:120,mx:230,ab:0,d:20,goz:[0,-.8,5.5],iha:1},AKINCI:{v0:95,mn:65,mx:125,ab:0,d:28,goz:[0,-1.35,2.9],iha:1},TB2:{v0:72,mn:50,mx:95,ab:0,d:17,goz:[0,-.7,1.95],iha:1},ANKA3:{v0:150,mn:110,mx:200,ab:0,d:17,goz:[0,-.55,2.75],iha:1},AKSUNGUR:{v0:85,mn:60,mx:110,ab:0,d:32,goz:[0,-1.1,4.15],iha:1}};
  let P=TIP.F16;

  const tg=new THREE.TorusGeometry(RAD,1.1,8,56),gates=[];
  for(let i=0;i<GATES;i++){const z=(i+1)*GAP,y=62+34*Math.sin(i*1.9)+(i%4===3?45:0),x=cx(z)+28*Math.sin(i*2.6);const m=new THREE.Mesh(tg,new THREE.MeshBasicMaterial({color:'#ff9d2e',transparent:true}));
    m.position.set(x,y,z);m.rotation.y=Math.atan2(cx(z+20)-cx(z-20),40);S.add(m);gates.push({m,x,y,z,st:0})}

  // çeviklik: rr tonoz hızı, pr yunuslama hızı (rad/sn)
  const CEV={F16:[4.3,1.05],KAAN:[4,1.05],HURJET:[3.7,1],HURKUS:[2.8,.85],KIZILELMA:[3.2,.9],AKINCI:[1.1,.42],TB2:[1.4,.55],ANKA3:[2.4,.7],AKSUNGUR:[1,.4]};for(const k in TIP)[TIP[k].rr,TIP[k].pr]=CEV[k];
  const st={on:false,mode:'hazir',view:0,ix:0,iy:0,iz:0,sx:0,sy:0,sz:0,spd:190,thr:.45,ab:false,time:0,hit:0,next:0,yaw:0,pitch:0,roll:0,g:1,gk:0,count:0,shake:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:''};
  const pos=new THREE.Vector3(),f=new THREE.Vector3(),cp=new THREE.Vector3(),look=new THREE.Vector3(),v=new THREE.Vector3(),q=new THREE.Quaternion(),qa=new THREE.Quaternion(),ust=new THREE.Vector3(),sag=new THREE.Vector3(),cu=new THREE.Vector3(0,1,0);
  const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1);
  const don=(ax,a)=>q.multiply(qa.setFromAxisAngle(ax,a)),donW=(ax,a)=>q.premultiply(qa.setFromAxisAngle(ax,a));
  const eksen=()=>{f.copy(Z).applyQuaternion(q);ust.copy(Y).applyQuaternion(q);sag.set(-1,0,0).applyQuaternion(q);st.pitch=Math.asin(clamp(f.y,-1,1));st.yaw=Math.atan2(f.x,f.z);st.roll=Math.atan2(-sag.y,ust.y)};
  const yonel=yaw=>{q.setFromAxisAngle(Y,yaw);eksen()};
  const thr0=()=>clamp((P.v0-P.mn*.55)/(P.mx-P.mn*.55)),reset=()=>{Object.assign(st,{mode:'sayim',count:3,spd:P.v0,thr:thr0(),ab:false,time:0,hit:0,next:0,g:1,gk:0,sx:0,sy:0,sz:0,fig:null,figur:0,stall:0,vrille:0,vt:0,uyari:''});pos.set(cx(START),80,START);yonel(Math.atan2(cx(START+50)-cx(START),50));gates.forEach(g=>{g.st=0;g.m.material.color.set('#ff9d2e');g.m.material.opacity=1});cp.set(pos.x,pos.y+6,pos.z-30);cu.set(0,1,0)};
  const CK=makeCockpit(S,env,cx,low);
  const api={scene:S,camera:cam,st,pos,gates,reset,n:GATES,
    cockpit:CK,toggleView(){st.view^=1},tip:()=>P,
    ucak(k,g){S.remove(jet);jet=g||f16;P=TIP[k];jet.rotation.order='YXZ';S.add(jet)},
    // figür: tonoz 360° yuvarlanma, takla 360° dikey çember
    figur(k){if(st.mode!=='ucus'||st.fig||st.vrille)return;st.fig={k,a:0,y:Math.sign(st.sx)||1}},
    update(dt,t,asp){
      tm.uniforms.t.value=t;st.ab=st.ab&&P.ab>0;
      if(st.mode==='sayim'){st.count-=dt;if(st.count<=0)st.mode='ucus'}
      const fly=st.mode==='ucus',adv=fly||st.mode==='sayim',e1=k=>1-Math.exp(-dt*k);
      st.sx+=((fly?st.ix:0)-st.sx)*e1(8);st.sy+=((fly?st.iy:0)-st.sy)*e1(7);st.sz+=((fly?st.iz:0)-st.sz)*e1(5);
      const want=lerp(P.mn*.55,P.mx,st.thr)+(st.ab?P.ab:0); // rölantide düz uçuş hızı stall hızının altında kalır
      if(adv){
        eksen();
        // kumanda etkinliği hızla artar; stall hızının altında yüzeyler tutmaz
        const vs=P.mn*.7,eff=clamp((st.spd-vs*.8)/(P.v0-vs*.8),.12,1.25);st.stall+=((st.spd<vs?1:0)-st.stall)*e1(3);
        let rr=st.sx*P.rr*eff,pr=st.sy*P.pr*eff,yr=st.sz*.45*eff;
        if(st.fig){const F=st.fig;if(F.k==='tonoz'){const w=Math.PI*2/1.15;rr=F.y*w;pr=.08;F.a+=w*dt}else{const w=P.pr*Math.max(eff,.75)*1.05;pr=w;rr*=.2;F.a+=w*dt}if(F.a>=Math.PI*2){st.fig=null;st.figur++}}
        else if(Math.abs(st.sx)<.06&&Math.abs(st.roll)<1.4&&!st.vrille)rr-=st.roll*1.1*eff; // bırakınca kanatları yavaşça düzler
        if(st.vrille){ // vite: burun aşağıda, uçak kendi ekseninde döner ve düşer
          st.vt+=dt;const ok=Math.abs(st.sx)<.25&&Math.abs(st.sy)<.35&&Math.abs(st.sz)<.3&&(st.thr>.6||st.ab);st.vrille=ok?Math.max(0,st.vrille-dt*.55):Math.min(1,st.vrille+dt*.3);
          donW(Y,st.vd*2.6*(.4+.6*st.vrille)*dt);const hedef=-1.05,yat=v.crossVectors(f,Y);if(yat.lengthSq()>1e-4)donW(yat.normalize(),(hedef-st.pitch)*1.8*dt);don(Z,(st.vd*.5-st.roll)*1.2*dt);
          st.spd+=(48-st.spd)*e1(.8)*st.vrille;pos.y-=dt*(26+40*st.vrille);if(st.vrille<=0){st.vrille=0;st.spd=Math.max(st.spd,P.mn*.9)}
        }else{
          don(X,-pr*dt);don(Z,rr*dt);don(Y,-yr*dt);
          // yatışta burun döner (koordineli dönüş), stall'da burun düşer
          eksen();donW(Y,-Math.sin(st.roll)*Math.cos(st.pitch)*.62*Math.min(1,eff)*dt);
          if(st.stall>.05){const ax=v.copy(sag).normalize();q.premultiply(qa.setFromAxisAngle(ax,st.stall*1.2*Math.cos(st.pitch)*dt*(ust.y>0?-1:1)));
            if(st.stall>.6&&fly&&!st.fig&&(Math.abs(st.sx)>.5||Math.abs(st.sz)>.5||Math.abs(st.roll)>1.2)){st.vrille=.6;st.vt=0;st.vd=Math.sign(st.sx||st.sz||st.roll)}}
        }
        q.normalize();eksen();
        // hız: motor, yerçekimi (tırmanışta yavaşlar, dalışta hızlanır) ve sert manevrada sürtünme
        st.spd+=(want-st.spd)*e1(want>st.spd?.7:.4)-9.81*f.y*.85*dt-Math.abs(pr)*st.spd*.05*dt;st.spd=Math.max(st.spd,22);
        const g=1+pr*st.spd/9.81*.42*Math.min(1,eff)+(st.vrille?-.6:0);st.g+=(clamp(g,-3,10.5)-st.g)*e1(4);
        st.gk=clamp(st.gk+(st.g>7.6?(st.g-7.6)*.22:st.g<-1.8?(-1.8-st.g)*.3:-.55)*dt,0,1); // g altında görüş kararır
        const pz=pos.z;if(!st.vrille)pos.addScaledVector(f,st.spd*dt*(st.mode==='sayim'?.35:1));else pos.addScaledVector(f,st.spd*dt*.35);if(pos.y>900)pos.y=900;
        st.uyari=st.vrille?'VİTE · KUMANDAYI BIRAK, GAZ AÇ':st.stall>.4?'STALL · HIZ DÜŞÜK':st.gk>.25?'YÜKSEK G':'';
        if(fly){st.time+=dt;
          const g=gates[st.next];if(g&&pz<g.z&&pos.z>=g.z){const ok=Math.hypot(pos.x-g.x,pos.y-g.y)<RAD+3;g.st=ok?1:-1;if(ok)st.hit++;g.m.material.color.set(ok?'#4dff8e':'#ff3322');st.next++}
          if(st.next>=GATES){st.mode='bitti';api.onEnd?.(true)}
          else if(pos.y-1.2<Math.max(ground(pos.x,pos.z),0)){st.mode='carpti';st.shake=1;api.onEnd?.(false)}
        }
      }else if(st.mode==='bitti'){pos.addScaledVector(f,st.spd*dt);pos.y+=30*dt;st.gk=Math.max(0,st.gk-dt)}
      jet.position.copy(pos);jet.quaternion.copy(q);jet.burn(st.ab?1:.12+.2*st.thr,t);
      gates.forEach((g,i)=>{const k=i===st.next?1+.035*Math.sin(t*6):1;g.m.scale.setScalar(k);g.m.material.opacity=g.st?.5:i===st.next?1:.4;g.m.visible=i>=st.next-1&&i<st.next+4});
      jet.updateMatrixWorld(true);st.shake*=Math.exp(-dt*2.5);const n=(st.ab?.06:.015)+st.shake*3+st.stall*.08+st.vrille*.12+Math.max(0,st.g-6)*.012;
      const inside=CK.G.visible=!!(st.view&&CK.ready&&st.mode!=='carpti'&&jet===f16),burun=!!(st.view&&jet!==f16&&st.mode!=='carpti');jet.show(!inside&&!(burun&&P.iha)&&st.mode!=='carpti');jet.kontrol?.(-st.sx*.35,st.sy*.3);jet.ic?.(burun);
      if(inside){ // baş, dönüşe doğru hafif bakar ve g ile çöker
        CK.G.position.copy(pos);CK.G.quaternion.copy(jet.quaternion);CK.G.updateMatrixWorld(true);CK.update(api,t,dt);
        cam.position.copy(v.set(-st.sx*.018,-(st.g-1)*.0022+Math.sin(t*61)*n*.012,0).applyMatrix4(CK.G.matrixWorld));cam.quaternion.copy(jet.quaternion);cam.rotateY(Math.PI-st.sx*.07);cam.rotateX(-.135);cam.rotateZ(st.sx*.03);cam.fov=60}
      else if(burun){cam.position.copy(v.set(...P.goz).applyMatrix4(jet.matrixWorld));cam.quaternion.copy(jet.quaternion);cam.rotateY(Math.PI);cam.rotateX(P.iha?-.06:-.03);cam.fov=P.iha?48:64}
      else if(st.mode==='carpti'){cam.position.y+=dt*9;cam.up.set(0,1,0);cam.lookAt(pos)}
      else{ // takip kamerası uçağın üst yönünü gecikmeyle izler: tonozda uçak döner, ufuk sonra yetişir
        cu.lerp(st.vrille?Y:ust,e1(st.fig?1.2:2.6)).normalize();
        look.copy(pos).addScaledVector(f,-(P.d+st.spd*.02)).addScaledVector(cu,5.2);cp.lerp(look,e1(7));
        const d=cp.distanceTo(pos),dm=P.d*2+2;if(d>dm)cp.sub(pos).multiplyScalar(dm/d).add(pos);cp.y=Math.max(cp.y,Math.max(ground(cp.x,cp.z),0)+3);
        cam.position.copy(cp);cam.position.x+=Math.sin(t*53)*n;cam.position.y+=Math.sin(t*47)*n;cam.up.copy(cu);look.copy(pos).addScaledVector(f,40);cam.lookAt(look);cam.fov=56+(st.spd-P.v0)*.06*190/P.v0}
      if(asp<1)cam.fov+=inside?24:16;
      land.material.uniforms.off.value.set(Math.round(pos.x/CELL)*CELL,Math.round((pos.z+NZ*CELL*.36)/CELL)*CELL);tm.uniforms.eye.value.copy(cam.position);sky.position.copy(cam.position);
    }};
  api.bore=()=>v.copy(F0()).project(cam);const F0=()=>new THREE.Vector3().copy(pos).addScaledVector(f,3000);
  api.debug=z=>{reset();pos.set(cx(z),75,z);yonel(Math.atan2(cx(z+50)-cx(z),50));don(Z,.5);eksen();st.next=gates.findIndex(g=>g.z>z);st.mode='ucus';st.ix=st.sx=.4;st.ab=true;st.spd=300;cp.copy(pos).add(new THREE.Vector3(-Math.sin(st.yaw)*24,6,-Math.cos(st.yaw)*24))};
  reset();st.mode='hazir';return api;
}

/** F-16 tarzı HUD çizimi (2D canvas) */
export function drawHud(g,w,h,F,night){
  const s=F.st,phone=w<700,C=night?'#f2fff5':F.cockpit.G.visible?'#58ff8a':'#7dffa0';let k=Math.min(1.15,Math.max(.72,w/1300)),X=w/2,Y=h/2,cxx=X,cyy=Y,gl=null,hw=0,hh=0;g.clearRect(0,0,w,h);
  if(s.mode==='carpti'||s.mode==='hazir')return;
  const inside=F.cockpit.G.visible,deg=h/2/Math.tan(F.camera.fov*Math.PI/360)*Math.tan(Math.PI/180);
  g.save();
  if(inside){ // çizim camın içine kırpılır, merkez gerçek uçuş yönüne oturur
    gl=F.cockpit.glass(F.camera,w,h);const xs=gl.map(p=>p[0]),ys=gl.map(p=>p[1]);hw=(Math.max(...xs)-Math.min(...xs))/2;hh=(Math.max(...ys)-Math.min(...ys))/2;
    g.beginPath();gl.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.clip();const b=F.bore();X=(b.x+1)*w/2;Y=(1-b.y)*h/2;k=hw/(phone?188:215);cxx=(Math.max(...xs)+Math.min(...xs))/2;cyy=(Math.max(...ys)+Math.min(...ys))/2+hh*.08}
  g.strokeStyle=g.fillStyle=C;g.lineWidth=inside?1.9:1.6;g.shadowColor='rgba(0,24,10,1)';g.shadowBlur=inside?7:4;g.font=`700 ${(inside?15:13)*k}px "JetBrains Mono",monospace`;g.textBaseline='middle';
  const L=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()};
  const bw=inside?hw*.50:phone?w*.34:270*k,bh=inside?hh*.56:190*k;
  // yunuslama merdiveni
  g.save();g.beginPath();g.rect(X-bw*.75,Y-bh,bw*1.5,bh*2);g.clip();g.translate(X,Y);g.rotate(-s.roll);const ppd=inside?deg:8.2*k,pd=s.pitch*57.3;
  for(let a=-40;a<=40;a+=5){const y=(pd-a)*ppd;if(inside&&a&&a%10)continue;if(Math.abs(y)>bh*1.2)continue;const l=a?62*k:bw*.7,gp=34*k;g.setLineDash(a<0?[7,5]:[]);L(-l-gp,y,-gp,y);L(gp,y,l+gp,y);g.setLineDash([]);if(a){const t=a>0?6:-6;L(-l-gp,y,-l-gp,y+t);L(l+gp,y,l+gp,y+t);g.textAlign='left';g.fillText(Math.abs(a),l+gp+6,y)}}g.restore();
  // uçuş yolu işareti
  g.beginPath();g.arc(X,Y,7*k,0,7);g.stroke();L(X-18*k,Y,X-7*k,Y);L(X+7*k,Y,X+18*k,Y);L(X,Y-7*k,X,Y-14*k);
  // şeritler
  const tape=(x,val,step,px,dir,lab)=>{g.save();g.beginPath();g.rect(x-90,Y-bh*.8,180,bh*1.6);g.clip();const b=Math.floor(val/step)*step;g.textAlign=dir<0?'right':'left';for(let i=-6;i<=6;i++){const q=b+i*step,y=Y+(val-q)/step*px;if(q<0||Math.abs(y-Y)<14*k)continue;const big=q/step%2===0;L(x,y,x+dir*(big?12:7),y);if(big)g.fillText(Math.round(q),x+dir*17,y)}g.restore();
    g.textAlign=dir<0?'right':'left';const bx=x+dir*8,bwid=58*k;g.strokeRect(dir<0?bx-bwid:bx,Y-12*k,bwid,24*k);g.fillText(Math.round(val),x+dir*16,Y+1);g.textAlign='center';g.fillText(lab,x+dir*(inside?18:34)*k,Y+bh*.8+14)};
  X=cxx;Y=cyy;
  tape(X-bw,s.spd*3.6,50,34*k,-1,'KM/S');tape(X+bw,F.pos.y,50,34*k,1,'METRE');
  // pusula
  const hd=((-s.yaw*57.3)%360+360)%360,cy=Y-bh-22*k;g.textAlign='center';for(let a=-30;a<=30;a+=5){const q=Math.round(hd/5)*5+a,x=X+(q-hd)*5.2*k;L(x,cy,x,cy-(q%10?5:9));if(q%10===0&&Math.abs(x-X)>33*k)g.fillText(String(((q%360)+360)%360/10|0).padStart(2,'0'),x,cy-18*k)}g.strokeRect(X-20*k,cy-30*k,40*k,20*k);g.fillText(String(Math.round(hd)%360).padStart(3,'0'),X,cy-19*k);
  // g, gaz
  g.textAlign='left';g.fillText(s.g.toFixed(1)+' G',X-bw-74*k,Y-bh*.8-8);g.fillText(s.ab?'ART YAKICI':'GAZ %'+Math.round(s.thr*100),X-bw-74*k,Y+bh*.8+36);
  if(inside){const b=F.bore();X=(b.x+1)*w/2;Y=(1-b.y)*h/2}
  // kapı işareti
  const G=F.gates[s.next];if(G){const v=G.m.position.clone();const d=v.distanceTo(F.pos);v.applyMatrix4(F.camera.matrixWorldInverse);const front=v.z<0;v.applyMatrix4(F.camera.projectionMatrix);let x=v.x*w/2+w/2-X,y=-v.y*h/2+h/2-Y;if(!front){x=-x;y=-y}const mx=inside?hw*.8:w*.40,my=inside?hh*.7:h*.36,out=!front||Math.abs(x)>mx||Math.abs(y)>my;if(out){const q=Math.max(Math.abs(x)/mx,Math.abs(y)/my,.001);x/=q;y/=q}
    g.strokeStyle=g.fillStyle='#ffc04a';g.shadowColor='rgba(40,20,0,.9)';const px=X+x,py=Y+y;if(out){g.save();g.translate(px,py);g.rotate(Math.atan2(y,x));g.beginPath();g.moveTo(14,0);g.lineTo(-8,9);g.lineTo(-8,-9);g.fill();g.restore()}else g.strokeRect(px-13*k,py-13*k,26*k,26*k);g.textAlign='center';g.fillText(Math.round(d)+' m',px,py+27*k)}
  g.restore();g.shadowBlur=0;
}
