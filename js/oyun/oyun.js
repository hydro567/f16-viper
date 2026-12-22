// Şahin: Kara Filo — görevler ve serbest uçuş. Modeller siteyle ortak (assets/).
import * as THREE from 'three';
import {EffectComposer} from '../../vendor/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from '../../vendor/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from '../../vendor/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from '../../vendor/examples/jsm/postprocessing/ShaderPass.js';
import {clamp,lerp} from '../util.js';
import {loadJet,makeJet,f16Kapla,f16Kaynak} from '../jet.js';
import {filo,SIRA} from '../filo.js';
import {dunya,SAAT,PAD,NP,nehir,zemin} from './dunya.js';
import {TIP,Ucak} from './ucus.js';
import {savas,tekParca} from './savas.js';
import {sesler} from './ses.js';
import {GOREV,SOZ,KISI} from './gorev.js';
import {KAPLAMA} from './kaplama.js';
import {hudCiz} from './hud.js';

const $=s=>document.querySelector(s),Q=new URLSearchParams(location.search),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),low=matchMedia('(max-width:820px),(pointer:coarse)').matches,dok=matchMedia('(pointer:coarse)').matches||Q.has('dok');
const oku=(k,d)=>{try{const v=localStorage.getItem('sahin-'+k);return v===null?d:JSON.parse(v)}catch{return d}},yaz=(k,v)=>{try{localStorage.setItem('sahin-'+k,JSON.stringify(v))}catch{}};
const UCAKLAR=['F16',...SIRA],hal=h=>document.body.dataset.hal=h,bas=(el,f)=>[...el.children].forEach((b,i)=>b.setAttribute('aria-pressed',f(i)));
let UK=oku('ucak','F16');if(!TIP[UK])UK='F16';const kap=oku('kaplama',{}),yil=oku('yildiz',[0,0,0,0,0]);let G=Math.min(yil.filter(Boolean).length,4),mod=oku('mod','gorev'),zor=oku('zor',1),saat=oku('saat','aksam');

async function boot(){
  const ren=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('test')});ren.toneMapping=THREE.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;ren.shadowMap.autoUpdate=false;
  const bar=f=>$('#bar').style.transform=`scaleX(${f})`,ara0=()=>new Promise(r=>setTimeout(r,0));
  await loadJet(low,f=>bar(f*.4));bar(.45);await ara0();const F=filo(low);await F.load;bar(.7);await ara0();
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.5,30000),D=dunya(sc,low),ses=sesler(),S=savas(sc,low,ses);ses.dinleyici=cam;S.sessiz=true;sc.add(cam);
  // düşman gövdeleri: tek parça, koyu boya, kırmızı kanat şeridi
  const govdeAl=(k,g,s)=>{const r=F.kaynak(k).r,p=r.parent;p.remove(r);r.position.set(0,0,0);r.rotation.set(0,0,0);const x=tekParca(r,g,s);p.add(r);return x};
  S.UG.av=govdeAl('HURJET','#1b1d21','#b3182b');bar(.78);await ara0();S.UG.as=govdeAl('KAAN','#0d0e11','#d0202e');S.UG.dost=govdeAl('HURJET','#8f999f','#e9e6e0');bar(.85);await ara0();
  const mats=new Set(),reg=o=>o.traverse(m=>m.material&&[].concat(m.material).forEach(x=>{if(x.isMeshStandardMaterial){x.userData.e??=x.envMapIntensity;mats.add(x)}}));
  const pm=new THREE.PMREMGenerator(ren),envler={},cevre=new THREE.Scene();{const k=sc.children.find(o=>o.geometry?.type==='SphereGeometry'),m=new THREE.Mesh(k.geometry,k.material);cevre.add(m);const y=new THREE.Mesh(new THREE.CircleGeometry(9000,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#2c2f26'}));y.position.y=-900;cevre.add(y);cevre.y=y}
  const saatAc=k=>{D.ayarla(k);if(!envler[k]){const a=SAAT[k];cevre.y.material.color.setRGB(...a.l.map((x,i)=>x*.05+a.a[i]*.12));envler[k]=pm.fromScene(cevre,.03,.1,30000).texture}sc.environment=envler[k];mats.forEach(m=>m.envMapIntensity=m.userData.e*.8)};

  // ---------- çizim zinciri
  const comp=new EffectComposer(ren,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4})),bloom=new UnrealBloomPass(new THREE.Vector2(4,4),.34,.6,1),bs=bloom.setSize.bind(bloom);bloom.setSize=(w,h)=>bs(Math.round(w*.5),Math.round(h*.5));
  const gr=new ShaderPass({uniforms:{tDiffuse:{value:null},uPx:{value:new THREE.Vector2()},uT:{value:0},uK:{value:0},uY:{value:0},uH:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;uniform vec2 uPx;uniform float uT,uK,uY,uH;vec3 T(vec2 q){vec3 c=texture2D(tDiffuse,q).rgb*1.75;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      void main(){vec2 d=v-.5;vec3 c=T(v),a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y)),lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.28,lo*.93,hi*1.05);
      float r=dot(d,d)*2.2;c*=1.-smoothstep(.3,1.1,r)*(.45+uK*1.5);c*=1.-uK*.45;c=mix(c,vec3(.75,.05,.02),uY*smoothstep(.12,.95,r)*.75);c+=(fract(sin(dot(v*700.,vec2(12.9898,78.233))+uT)*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`});gr.material.toneMapped=false;
  comp.addPass(new RenderPass(sc,cam));comp.addPass(bloom);comp.addPass(gr);
  const inf=ren.getContext().getExtension('WEBGL_debug_renderer_info'),zayif=/Intel|UHD|Iris|Vega/i.test(inf?ren.getContext().getParameter(inf.UNMASKED_RENDERER_WEBGL):'');
  let W=1,H=1,pr=Math.min(devicePixelRatio,low?1.5:2),golgeAra=1,kareNo=0,taban=Math.max(.6,Math.min(1,pr)*.7),kademe=0;const hud=$('#hud'),hg=hud.getContext('2d');
  const boyut=()=>{W=innerWidth;H=innerHeight;ren.setPixelRatio(pr);ren.setSize(W,H,false);comp.setPixelRatio(pr);comp.setSize(W,H);gr.uniforms.uPx.value.set(1/(W*pr),1/(H*pr));const d=Math.min(devicePixelRatio,1.5);hud.width=W*d;hud.height=H*d;hg.setTransform(d,0,0,d,0,0);cam.aspect=W/H};
  const hafif=k=>{kademe=k;const s=k>=3?0:k>=1?2:4;for(const r of[comp.renderTarget1,comp.renderTarget2])if(r.samples!==s){r.samples=s;r.dispose()}bloom.enabled=k<1;golgeAra=[1,2,4,4,6][k];D.gorsel(k<4)};if(zayif)hafif(1);boyut();addEventListener('resize',boyut);
  let fa=0,fn=0;const ayar=dt=>{if(dt>.09||document.hidden)return;fa+=dt;if(++fn<30)return;const ms=fa/fn*1000;fa=fn=0;if(ms>(kademe<2?18.2:20)){if(pr>taban+.01){pr=Math.max(taban,pr*(ms>27?.78:.9));boyut()}else if(kademe<4)hafif(kademe+1)}};

  // ---------- uçak ve kaplama
  const jetler={};let jet=null,u=new Ucak(TIP.F16);
  const giy=()=>{const i=kap[UK]||0,sk=KAPLAMA[i].sk;if(UK==='F16')f16Kapla(low,sk);else F.kapla(UK,sk);mats.forEach(m=>m.envMapIntensity=m.userData.e*.8)};
  const ucakAc=k=>{UK=k;yaz('ucak',k);if(jet)sc.remove(jet);if(!jetler[k]){if(k==='F16'){const j=makeJet({gear:false,tanks:false,bombs:false,flame:true});for(const c of[...j.children])if(c.isLight)j.remove(c);jetler[k]=j}else jetler[k]=F.ucak(k);reg(jetler[k])}jet=jetler[k];jet.show(true);sc.add(jet);const e=u;u=new Ucak(TIP[k]);u.pos.copy(e.pos);u.q.copy(e.q);u.eksen();u.vel=V();giy();S.oyuncu=u};

  // ---------- telsiz ve yazılar
  let sira=[],kon=0;const tl=$('#telsiz'),soyle=(...a)=>sira.push(...a),telsizAdim=dt=>{kon-=dt;if(kon<=0){if(tl.classList.contains('ac')&&kon>-.25&&!sira.length){}if(sira.length){const id=sira.shift(),k=id[0];tl.dataset.k=k;tl.children[0].textContent=KISI[k][0];tl.children[1].textContent=SOZ[id];tl.classList.add('ac');kon=Math.max(2,SOZ[id].length*.062)+.4;ses.soyle(id).then(d=>{if(d)kon=d+.45})}else tl.classList.remove('ac')}};
  let uyT=0;const uyar=(t,s=1.6,iyi=0)=>{const e=$('#uyari');e.textContent=t;e.className=iyi?'iyi':'';uyT=s};
  const amac=(t,s='',k=null)=>{const a=$('#amac');if(a.children[0].textContent!==t)a.children[0].textContent=t;if(a.children[1].textContent!==s)a.children[1].textContent=s;a.children[2].style.display=k===null?'none':'block';if(k!==null){a.children[2].firstChild.style.transform=`scaleX(${k})`;a.children[2].firstChild.style.background=k>.7?'#f04a2c':''}};
  const orta=(b,y,ek,d)=>{birak();$('#oBas').textContent=b;$('#oYazi').textContent=y;$('#oEk').innerHTML=ek||'';const o=$('#oDug');o.innerHTML='';d.forEach(([t,f],i)=>{const e=document.createElement('button');e.type='button';e.textContent=t;if(!i)e.className='ana';e.onclick=f;o.append(e)});hal('orta');o.firstChild.focus({preventScroll:true})};
  const KUM=`<ul class="pc"><li><b>Fare</b>uçağı yönlendir</li><li><b>Sol tık</b>top</li><li><b>Sağ tık</b>kilitli füze</li><li><b>B</b>bomba bırak</li><li><b>F</b>fişek, füzeyi şaşırtır</li><li><b>Shift</b>tam gaz</li><li><b>W / S</b>gaz aç, kıs</li><li><b>A / D</b>yatış</li><li><b>R / T</b>tonoz, takla</li><li><b>C</b>kamera</li></ul><ul class="tel"><li><b>Sol taraf</b>sürükle, yönlendir</li><li><b>Top</b>basılı tut</li><li><b>Füze</b>kırmızı kilitte bas</li><li><b>Fişek</b>füze gelince bas</li></ul>`,KUMS=`<ul class="pc"><li><b>Fare</b>uçağı yönlendir</li><li><b>Shift</b>tam gaz</li><li><b>W / S</b>gaz aç, kıs</li><li><b>G</b>renkli duman</li><li><b>R / T</b>tonoz, takla</li><li><b>N</b>günün saati</li><li><b>C</b>kamera: arka, burun, sinema</li><li><b>Esc</b>durdur</li></ul><ul class="tel"><li><b>Sol taraf</b>sürükle, yönlendir</li><li><b>Duman</b>aç, kapat</li><li><b>Tonoz</b>kendi ekseninde dön</li></ul>`;

  // ---------- oyun durumu
  let oyun=null,duman=true,kam=0,nis=V(0,0,1),ay=0,ap=0,fareli=true,kilit=0,hed=null,bipT=0,atT=0,taraf=1,calT=0,yaraT=0,sonY=0,dusus=null,dT=0,kosu=0,dost=null,halkalar=[],nokta=null,olmeT=0;const camD=V(0,0,1),cu=V(0,1,0),cp=V(),kd={},tus={},mv=V(),L=V(),sonuc={};
  const hG=new THREE.TorusGeometry(40,1.3,8,56);
  const halkaSil=()=>{for(const h of halkalar)sc.remove(h.m);halkalar=[]};
  const cephane=()=>({fuze:u.T.fuze,bomba:u.T.bomba,flare:u.T.flare,rf:0,rb:0,rl:0});let mm=cephane();
  const silahYaz=()=>{const l=[['Füze',mm.fuze,'Sağ tık'],['Bomba',mm.bomba,'B'],['Fişek',mm.flare,'F']],s=l.map(a=>a[1]).join();if(silahYaz.s===s)return;silahYaz.s=s;$('#silah').innerHTML=l.map(a=>`<li class="${a[1]?'':'bos'}"><b>${a[1]}</b>${a[0]}<kbd class="pc">${a[2]}</kbd></li>`).join('')};
  const yerlestir=(z,y=240)=>{const x=nehir(z);u.sifir();const y0=Math.max(y,zemin(x,z)+90),ny=Math.atan2(nehir(z+700)-x,700);let yon=ny,iyi=-1e9;for(let i=-8;i<=8;i++){const a=ny+i*.07;let m=1e9;for(let k=60;k<=1500;k+=60)m=Math.min(m,y0-zemin(x+Math.sin(a)*k,z+Math.cos(a)*k)+k*.05);m=Math.min(m,90)-Math.abs(i)*3;if(m>iyi){iyi=m;yon=a}}u.koy(x,y0,z,yon);u.can=u.T.can;u.olu=0;u.vel.copy(u.f).multiplyScalar(u.spd);nisanla();camD.copy(u.f);cp.copy(u.pos).addScaledVector(u.f,-u.T.d);jet.show(true)};
  const nisanla=()=>{ay=u.yaw;ap=u.pitch;nis.copy(u.f)};
  const pedler=l=>{for(let i=0;i<NP;i++){const p=l[i];p?PAD[i].set(...p):PAD[i].set(0,1e7,1,0)}};
  const sesleriHazirla=g=>{const s=JSON.stringify(g);for(const k in SOZ)if(s.includes(k)||/k_(can|vur|dus)/.test(k))ses.yukle(k)};

  const basla=(i,ad=0)=>{const g=GOREV[i];S.temizle();halkaSil();dost&&(sc.remove(dost.m),dost=null);nokta=null;pedler(g.duz);saatAc(Q.get('saat')||g.saat);sesleriHazirla(g);S.sessiz=false;S.zor=[.6,1,1.45][zor];
    if(!oyun||oyun.i!==i||ad===0)Object.assign(sonuc,{t:0,yara:0,olum:0,puan:0,atis:0,isabet:0});oyun={tip:'gorev',i,g,ad:-1,gor:0,bitti:0};kam%=2;document.body.classList.remove('serbest');mm=cephane();sira=[];kon=0;yerlestir(g.adim[ad].z-(ad&&g.adim[ad].t!=='kac'?1500:0));adimAc(ad);hal('ucus');perde(0);kilitle();sonY=0;hed=null;kilit=0};
  const serbest=()=>{S.temizle();halkaSil();dost&&(sc.remove(dost.m),dost=null);nokta=null;pedler([]);saatAc(saat);S.sessiz=true;oyun={tip:'serbest'};document.body.classList.add('serbest');sira=[];kon=0;tl.classList.remove('ac');yerlestir(0,230);amac('Serbest uçuş',SAAT[saat].ad);hal('ucus');perde(0);kilitle()};
  const perde=v=>$('#perde').classList.toggle('ac',!!v);
  const once=(z,yan,y)=>{const f=V(u.f.x,0,u.f.z).normalize(),p=u.pos.clone().addScaledVector(f,z).addScaledVector(V(-f.z,0,f.x),yan);p.y=Math.max(zemin(p.x,p.z)+160,u.pos.y+y);return p};
  const avGonder=(n,arkadan,o={})=>{const hiz=Math.min(172,u.T.mx*.8);for(let j=0;j<n;j++){const z=arkadan?-900-j*160:1900+j*260,p=once(z,(j-(n-1)/2)*170,40+j*25),yaw=arkadan?u.yaw:u.yaw+Math.PI;S.dusmanUcak('av',p,{ad:'Av uçağı',v:hiz,yaw,can:42,isabet:.4+zor*.15,pr:Math.min(.74,u.T.pr*.72),rr:2.6,flare:1,...o})}};
  const adimAc=k=>{const g=oyun.g,a=g.adim[k];oyun.ad=k;oyun.a=a;oyun.at=0;oyun.dalga=0;oyun.bek=0;soyle(...a.s);nokta=null;
    if(a.t==='halka'){for(let i=0;i<a.n;i++){const z=a.z+1100+i*620,x=nehir(z)+30*Math.sin(i*2.1),m=new THREE.Mesh(hG,new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.35,.35)}));m.position.set(x,85+24*Math.sin(i*1.7),z);m.rotation.y=Math.atan2(nehir(z+20)-nehir(z-20),40);sc.add(m);halkalar.push({m,s:0})}oyun.hi=0;oyun.hg=0}
    if(a.t==='vur')for(const[t,dx,dz,o={}]of a.h){const eski=t==='hangar'&&S.hedef.find(h=>h.tur==='hangar');if(eski){eski.ana=!o.ust;continue}const c=o.nz?[nehir(o.nz),o.nz]:g.duz[o.d||0];S.yerHedef(t,c[0]+dx,c[1]+dz,{...o,menzil:t==='sam'?1900:0})}
    if(a.t==='kac'){oyun.zs=Math.max(u.pos.z,a.z)+a.yol;oyun.sure=a.yol/(u.T.v0*.92)+22;nokta=V(nehir(oyun.zs),180,oyun.zs);avGonder(a.av,true);oyun.ft=5}
    if(a.t==='hava'){oyun.bek=2.5;if(a.dost){const m=new THREE.Mesh(S.UG.dost,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.3}));sc.add(m);dost={m,p:u.pos.clone().addScaledVector(u.sag,-60),t:5,q:u.q.clone()}}}};
  const ileri=()=>{const g=oyun.g;sonuc.puan+=S.puan;sonuc.atis+=S.atis;sonuc.isabet+=S.isabet;S.puan=S.atis=S.isabet=0;if(oyun.ad+1<g.adim.length){adimAc(oyun.ad+1);uyar('YENİ GÖREV',1.8,1);u.can=Math.min(u.T.can,u.can+u.T.can*.4)}else{oyun.bitti=1e-3;if(g.bitis)soyle(g.bitis);soyle(g.son);uyar('GÖREV TAMAM',3,1)}};
  const gorevAdim=dt=>{const o=oyun,a=o.a;if(o.bitti){o.bitti+=dt;u.can=Math.max(u.can,30);if(o.bitti>5&&!sira.length&&kon<=.2||o.bitti>16)kazan();return}if(u.olu)return;o.at+=dt;sonuc.t+=dt;
    if(a.t==='halka'){const h=halkalar[o.hi];if(!h)return ileri();nokta=h.m.position;if(u.pos.z>h.m.position.z){const ok=Math.hypot(u.pos.x-h.m.position.x,u.pos.y-h.m.position.y)<44;if(ok){o.hg++;ses.cal('kapi');uyar('GÜZEL',.7,1)}h.m.visible=false;o.hi++}halkalar.forEach((h,i)=>h.m.scale.setScalar(i===o.hi?1+.03*Math.sin(kosu*6):.8));amac(a.m,`${o.hg}/${a.n}`)}
    else if(a.t==='vur'){const l=S.hedef.filter(h=>h.ana&&h.yer),k=l.filter(h=>!h.olu);amac(a.m,`${l.length-k.length}/${l.length}`,a.irtifa?o.gor:null);
      if(a.irtifa){const y=u.pos.y-zemin(u.pos.x,u.pos.z),g=k.some(h=>h.tur==='radar'&&h.pos.distanceTo(u.pos)<4200)&&y>a.irtifa;o.gor=clamp(o.gor+(g?dt/6:-dt/9));if(g&&o.gor>.35)uyar('ALÇAL · RADAR SENİ GÖRÜYOR',.2);if(o.gor>=1&&!o.gordu){o.gordu=1;soyle('k_2c');avGonder(2,false)}}
      if(!k.length&&l.length)ileri();else if(a.irtifa&&o.vs!==k.length){if(o.vs>k.length&&k.length===2)soyle('k_2b');o.vs=k.length}}
    else if(a.t==='kac'){const kal=o.sure-o.at,m=o.zs-u.pos.z;nokta.x=nehir(o.zs);amac(a.m,`${Math.max(0,m/1000).toFixed(1).replace('.',',')} km · ${Math.max(0,Math.ceil(kal))} sn`);o.ft-=dt;
      if(o.ft<=0&&S.fuze.filter(f=>f.h===u).length<2){o.ft=9/S.zor+Math.random()*4;const p=u.pos.clone().addScaledVector(u.f,-1000);p.y=Math.max(p.y,zemin(p.x,p.z)+60);S.fuzeAt(p,u.spd+40,u.pos.clone().sub(p),u,true,{don:.95,mx:u.spd+150,guc:32*S.zor,om:12});if(!o.fs){o.fs=1;soyle('k_3c')}}
      if(m<=0)return ileri();if(kal<=0&&!o.bitti){u.can=0;ol('Süre bitti. Düşman bölgesi kapandı.')}}
    else if(a.t==='hava'){const c=S.hedef.filter(h=>h.tur==='ucak'&&!h.olu);amac(a.m,a.boss?'':`Dalga ${Math.min(o.dalga+(o.bek>0?1:0),a.dalga.length)}/${a.dalga.length} · ${c.length} uçak`,null);
      if(o.bek>0){o.bek-=dt;if(o.bek<=0){const d=a.dalga[o.dalga++];if(Array.isArray(d))o.as=S.dusmanUcak('as',once(2100,0,120),{ad:'Gölge',v:Math.min(200,u.T.mx*.92),yaw:u.yaw+Math.PI,can:560,r:11,isabet:.8,pr:Math.min(.98,u.T.pr*.88),rr:3.4,flare:5,ust:1,p:2000});else avGonder(d);uyar(Array.isArray(d)?'GÖLGE GELDİ':'DÜŞMAN UÇAKLARI',2)}}
      else{if(o.as&&!o.yr&&o.as.can<300){o.yr=1;soyle('g_5b');avGonder(2,false)}if(a.orta&&!o.os&&o.dalga===2&&c.length===1){o.os=1;soyle(a.orta)}if(a.boss?o.as.olu:!c.length){if(o.dalga<a.dalga.length)o.bek=3.5;else ileri()}}}};
  const kazan=()=>{const i=oyun.i,y=sonuc.olum===0&&sonuc.yara<u.T.can*.6?3:sonuc.olum<2?2:1,yeni=!yil[i],tut=sonuc.atis?Math.round(sonuc.isabet/sonuc.atis*100):0;yil[i]=Math.max(yil[i],y);yaz('yildiz',yil);oyun=null;ses.dur();S.sessiz=true;const acilan=KAPLAMA.find(k=>k.kilit===i+1&&yeni);
    orta(i===4?'Kara Filo bitti':'Görev tamam',(i===4?'Planlar yandı, Gölge düştü. Gökyüzü yine senin.':GOREV[i+1]?'Sıradaki: '+GOREV[i+1].ad+'.':'')+(acilan?` ${acilan.ad} kaplaması açıldı.`:''),`<div class="yildiz" aria-label="${y} yıldız">${'★'.repeat(y)}<span style="opacity:.25">${'★'.repeat(3-y)}</span></div><dl><div><dt>Süre</dt><dd>${Math.floor(sonuc.t/60)}:${String(Math.floor(sonuc.t%60)).padStart(2,'0')}</dd></div><div><dt>Puan</dt><dd>${sonuc.puan}</dd></div><div><dt>Top isabeti</dt><dd>%${tut}</dd></div></dl>`,[...(i<4?[['Sonraki görev',()=>{G=i+1;menuYaz();brif(G)}]]:[['Serbest uç',()=>{ses.ac();serbest()}]]),['Tekrar oyna',()=>brif(i)],['Menü',menu]])};
  const ol=n=>{if(u.olu)return;u.olu=1e-3;olmeT=0;u.neden=n;S.patlat(u.pos,1.8);jet.show(false);sonuc.olum++;ses.dur();sira=[];kon=0};
  S.olay=(t,h,k)=>{if(t==='yara'){if(u.olu||oyun?.bitti)return;u.can-=h;sonuc.yara+=h;yaraT=1;sonY=kosu;S.sars=Math.max(S.sars,k==='fuze'?1:.25);ses.cal('vurus',null,k==='fuze'?1.2:.6);if(u.can<u.T.can*.3&&!oyun.kc){oyun.kc=1;soyle('k_can')}if(u.can<=0)ol(k==='fuze'?'Füze isabet etti. Uyarı gelince fişek at ve sert dön.':'Uçağın fazla hasar aldı. Peşindeki düşmanı tonozla şaşırt.')}
    else if(t==='isabet')calT=1;else if(t==='oldu'){if(h===hed){hed=null;kilit=0}calT=1;if(k)uyar(h.ad.toLocaleUpperCase('tr')+(h.tur==='ucak'?' DÜŞTÜ':' YOK EDİLDİ'),1.3,1);if(k&&h.tur==='ucak'&&!sira.length&&kon<0&&Math.random()<.5&&!oyun.a.boss)soyle('k_dus')}};

  // ---------- menü
  const brif=i=>{G=i;const g=GOREV[i];ses.ac();orta(`${i+1}. ${g.ad}`,g.ozet,KUM,[['Kalkış',()=>basla(i)],['Menü',menu]])};
  const menu=()=>{ses.dur();S.temizle();halkaSil();dost&&(sc.remove(dost.m),dost=null);nokta=null;S.sessiz=true;oyun=null;kam=0;birak();pedler([]);saatAc(mod==='serbest'?saat:GOREV[G].saat);u.sifir();u.koy(nehir(-3000),360,-3000,0);u.olu=0;jet.show(true);hg.clearRect(0,0,W,H);sira=[];tl.classList.remove('ac');perde(0);menuYaz();hal('menu')};
  const oz=(x,a,b)=>Math.round(clamp((x-a)/(b-a))*9+1);
  const menuYaz=()=>{$('#menu').dataset.m=mod;for(const b of $('#mod').children)b.setAttribute('aria-pressed',b.dataset.m===mod);const ac=yil.findIndex(y=>!y),son=ac<0?4:ac;G=Math.min(G,son);
    $('#gList').innerHTML=GOREV.map((g,i)=>`<button type="button" aria-pressed="${i===G}" ${i>son?'disabled':''}><b>${i+1}</b>${g.ad}<em>${i>son?'Kilitli':'★'.repeat(yil[i])}</em></button>`).join('');[...$('#gList').children].forEach((b,i)=>b.onclick=()=>{G=i;saatAc(GOREV[i].saat);menuYaz()});$('#gOzet p').textContent=GOREV[G].ozet;
    bas($('#zorluk'),i=>i===zor);bas($('#saatler'),i=>Object.keys(SAAT)[i]===saat);const T=TIP[UK];$('#uAd').textContent=T.ad;$('#uOz').innerHTML=[['Hız',oz(T.mx+T.ab,120,365)],['Çeviklik',oz(T.pr*T.rr,1,4.9)],['Gövde',oz(T.can,75,150)],['Füze',T.fuze],['Bomba',T.bomba]].map(a=>`<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('');
    const k=kap[UK]||0;$('#kList').innerHTML=KAPLAMA.map((a,i)=>`<button type="button" aria-label="${a.ad}" aria-pressed="${i===k}" ${a.kilit&&!yil[a.kilit-1]?'disabled':''} style="background-image:linear-gradient(135deg,${a.r[0]} 50%,${a.r[1]} 50%)"></button>`).join('');[...$('#kList').children].forEach((b,i)=>{b.onclick=()=>{kap[UK]=i;yaz('kaplama',kap);giy();menuYaz()};b.onpointerenter=()=>$('#kAd').textContent=KAPLAMA[i].ad+(b.disabled?`: ${KAPLAMA[i].kilit}. görevi bitirince açılır`:'');b.onpointerleave=()=>$('#kAd').textContent=KAPLAMA[kap[UK]||0].ad});$('#kAd').textContent=KAPLAMA[k].ad};
  $('#zorluk').innerHTML=['Kolay','Normal','Zor'].map(a=>`<button type="button">${a}</button>`).join('');[...$('#zorluk').children].forEach((b,i)=>b.onclick=()=>{zor=i;yaz('zor',i);menuYaz()});
  $('#saatler').innerHTML=Object.values(SAAT).map(a=>`<button type="button">${a.ad}</button>`).join('');[...$('#saatler').children].forEach((b,i)=>b.onclick=()=>{saat=Object.keys(SAAT)[i];yaz('saat',saat);saatAc(saat);menuYaz()});
  for(const b of $('#mod').children)b.onclick=()=>{mod=b.dataset.m;yaz('mod',mod);saatAc(mod==='serbest'?saat:GOREV[G].saat);menuYaz()};
  const degis=d=>{ucakAc(UCAKLAR[(UCAKLAR.indexOf(UK)+d+9)%9]);menuYaz()};$('#uL').onclick=()=>degis(-1);$('#uR').onclick=()=>degis(1);
  $('#basla').onclick=()=>{ses.ac();if(mod==='serbest')orta('Serbest uçuş','Çarparsan sorun değil, hemen yeniden havalanırsın.',KUMS,[['Kalkış',serbest],['Menü',menu]]);else brif(G)};
  const durdur=()=>{if(document.body.dataset.hal!=='ucus'||u.olu)return;ses.dur();orta('Durduruldu',oyun.tip==='gorev'?`Görev: ${oyun.a.m}.`:'Hazır olunca devam et.',oyun.tip==='gorev'?KUM:KUMS,[['Devam et',()=>{hal('ucus');kilitle();son=performance.now()}],...(oyun.tip==='gorev'?[['Baştan başla',()=>basla(oyun.i)]]:[]),[ses.acik?'Sesi kapat':'Sesi aç',e=>{ses.sessiz(ses.acik);e.currentTarget.textContent=ses.acik?'Sesi kapat':'Sesi aç'}],['Menü',menu]])};$('#bAra').onclick=durdur;$('#bKam').onclick=()=>kamDeg();

  // ---------- kumanda
  const kilitle=()=>{if(!dok&&!Q.has('test'))try{const r=$('#c').requestPointerLock();r?.catch?.(()=>{})}catch{}},birak=()=>{for(const k in tus)tus[k]=false;for(const k in kd)kd[k]=false;kx=ky=0;if(document.pointerLockElement)document.exitPointerLock()};let kx=0,ky=0,fx=0,fy=0;
  document.addEventListener('pointerlockchange',()=>{const k=!!document.pointerLockElement;document.body.classList.toggle('kilitli',k);if(!k)durdur()});
  const kamDeg=()=>{kam=(kam+1)%(oyun?.tip==='serbest'?3:2);sinT=0;if(kam===2)uyar('SİNEMA KAMERASI',1,1)};let sinT=0;const sinP=V();
  const havada=()=>document.body.dataset.hal==='ucus';
  addEventListener('mousemove',e=>{if(!havada()||dok)return;if(document.pointerLockElement){if(!fareli&&Math.abs(e.movementX)+Math.abs(e.movementY)>2){fareli=true;nisanla()}if(fareli){ay-=e.movementX*.0021;ap=clamp(ap-e.movementY*.0021,-1.35,1.35)}}else{fx=(e.clientX/W-.5)*2;fy=(e.clientY/H-.5)*2;document.body.classList.add('fare');fareli=true}});
  addEventListener('mousedown',e=>{if(!havada()||dok||e.target.closest('button'))return;if(!document.pointerLockElement)kilitle();if(e.button===0)kd.ates=true;if(e.button===2)fuzeBas()});addEventListener('mouseup',e=>{if(e.button===0)kd.ates=false});addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('wheel',e=>{if(havada())u.c.thr=clamp(u.c.thr-e.deltaY*.0006)},{passive:true});
  const EY={KeyB:()=>bombaBas(),KeyF:()=>flareBas(),KeyE:()=>fuzeBas(),KeyR:()=>figur('tonoz'),KeyT:()=>figur('takla'),KeyC:()=>kamDeg(),KeyG:()=>duman=!duman,KeyN:()=>{if(oyun?.tip!=='serbest')return;const k=Object.keys(SAAT);saat=k[(k.indexOf(saat)+1)%4];yaz('saat',saat);saatAc(saat);amac('Serbest uçuş',SAAT[saat].ad)},KeyP:durdur,Escape:durdur};
  addEventListener('keydown',e=>{const h=document.body.dataset.hal;if(h==='menu'&&!e.repeat){if(e.code==='ArrowRight'&&!e.target.closest('#menu'))degis(1);if(e.code==='ArrowLeft'&&!e.target.closest('#menu'))degis(-1)}if(h!=='ucus')return;if(/Arrow|Space|Tab/.test(e.code))e.preventDefault();if(!e.repeat)EY[e.code]?.();tus[e.code]=true});addEventListener('keyup',e=>tus[e.code]=false);addEventListener('blur',()=>{for(const k in tus)tus[k]=false;kd.ates=false;if(havada()&&!Q.has('test'))durdur()});
  let kId=null,k0=[0,0];const kol=$('#kol');addEventListener('pointerdown',e=>{if(!dok||!havada()||e.target.closest('button')||e.clientX>W*.55)return;kId=e.pointerId;k0=[e.clientX,e.clientY];kol.style.left=e.clientX-58+'px';kol.style.bottom=H-e.clientY-58+'px';fareli=true});
  addEventListener('pointermove',e=>{if(e.pointerId!==kId)return;const c=v=>clamp(v/52,-1,1);kx=c(e.clientX-k0[0]);ky=c(e.clientY-k0[1]);kol.firstElementChild.style.transform=`translate(${kx*40}px,${ky*40}px)`});for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerId!==kId)return;kId=null;kx=ky=0;kol.firstElementChild.style.transform=''});
  for(const b of document.querySelectorAll('#dok button')){const t=b.dataset.t;b.onpointerdown=e=>{e.preventDefault();b.classList.add('bas');({fuze:fuzeBas,bomba:bombaBas,flare:flareBas,duman:()=>duman=!duman,tonoz:()=>figur('tonoz')})[t]?.();kd[t]=true};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{b.classList.remove('bas');kd[t]=false}}
  const savasta=()=>oyun?.tip==='gorev'&&havada()&&!u.olu,figur=k=>{if(havada()&&!u.olu){u.figur(k);if(k==='takla')fareli=false}};
  const fuzeBas=()=>{if(!savasta())return;if(!mm.fuze)return uyar('FÜZE BİTTİ · DOLUYOR',1);if(!hed||kilit<1)return uyar(hed?'KİLİT BEKLE':'HEDEFE DÖN',.8);mm.fuze--;taraf*=-1;S.fuzeAt(u.pos.clone().addScaledVector(u.sag,taraf*u.T.d*.1).addScaledVector(u.ust,-1),u.spd,u.f,hed,false,{don:2.1,guc:hed.yer?85:75});kilit=.55};
  const bombaBas=()=>{if(!savasta())return;if(!mm.bomba)return uyar('BOMBA BİTTİ · DOLUYOR',1);mm.bomba--;S.bombaAt(u.pos.clone().addScaledVector(u.ust,-2),u.vel)};
  const flareBas=()=>{if(!savasta())return;if(!mm.flare)return uyar('FİŞEK BİTTİ · DOLUYOR',1);mm.flare--;S.flareAt(u)};

  const a1=V(),a2=V(),q=new THREE.Quaternion();
  const silahAdim=dt=>{ // hedef seçimi, kilit, top, dolum
    let en=1e9,y=null;for(const h of S.hedef){if(h.olu)continue;const d=h.pos.distanceTo(u.pos);if(d>4200)continue;const a=Math.acos(clamp(a1.copy(h.pos).sub(u.pos).normalize().dot(fareli?nis:u.f),-1,1)),p=a*(h.ana?1:1.5)*(h===hed?.6:1)+d/9000;if(a<.6&&p<en){en=p;y=h}}if(y!==hed){hed=y;kilit=0}
    if(hed){const d=hed.pos.distanceTo(u.pos),a=a1.copy(hed.pos).sub(u.pos).normalize().dot(u.f),e=kilit;kilit=clamp(kilit+(a>.965&&d<2700?dt/.85:-dt*1.6));bipT-=dt;if(kilit>0&&kilit<1&&a>.965&&bipT<=0){bipT=.17;ses.cal('kilit')}if(kilit>=1&&e<1)ses.cal('kilitli')}
    atT-=dt;if((kd.ates||tus.Space)&&atT<=0){atT=.065;taraf*=-1;a1.copy(u.f);if(hed){a2.copy(S.onle(u.pos,hed.pos,hed.vel,900+u.spd)).sub(u.pos).normalize();const k=a2.dot(u.f);if(k>.9955)a1.lerp(a2,.85).normalize()}a1.x+=(Math.random()-.5)*.006;a1.y+=(Math.random()-.5)*.006;S.mermi(a2.copy(u.pos).addScaledVector(u.f,8).addScaledVector(u.sag,taraf*1.1).addScaledVector(u.ust,-.3),a1.multiplyScalar(900+u.spd),5.5*u.T.top,false);S.P.ekle(a2.x,a2.y,a2.z,u.vel.x,u.vel.y,u.vel.z,.045,1.4,0,1,.7,.3,1);if(taraf>0)ses.cal('top');S.sars=Math.max(S.sars,.09)}
    for(const[k,r,s]of[['fuze','rf',11],['bomba','rb',9],['flare','rl',7]])if(mm[k]<u.T[k]){mm[r]+=dt;if(mm[r]>s){mm[r]=0;mm[k]++}}silahYaz();if(kosu-sonY>7&&u.can<u.T.can)u.can=Math.min(u.T.can,u.can+dt*3.5);$('#can').style.transform=`scaleX(${clamp(u.can/u.T.can)})`;$('#can').style.background=u.can<u.T.can*.35?'#f04a2c':'';
    if((dT-=dt)<=0){dT=.05;dusus=S.dusus(u.pos,u.vel,dusus||V())}};
  let izT=0,izR=0;const izler=dt=>{ // duman, kanat ucu buharı, art yakıcı parıltısı
    if(oyun?.tip==='serbest'&&duman||!havada()&&0){izT+=dt;const ad=.0085;while(izT>ad){izT-=ad;const k=KAPLAMA[kap[UK]||0].r,c=izler.c&&izler.k===k?izler.c:(izler.k=k,izler.c=[new THREE.Color(k[0]),new THREE.Color('#f4f2ec'),new THREE.Color(k[1])]);izR=(izR+1)%3;const e=[-1.5,0,1.5][izR],r=c[izR];a1.copy(u.pos).addScaledVector(u.f,-9-izT*u.spd).addScaledVector(u.sag,e*1.3);S.P.ekle(a1.x,a1.y,a1.z,(Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2,7,2.3,3.6,Math.min(1,r.r*1.7+.04),Math.min(1,r.g*1.7+.04),Math.min(1,r.b*1.7+.04),0)}}
    if(u.g>5.2)for(const k of[-1,1]){a1.copy(u.pos).addScaledVector(u.sag,k*u.T.d*.19).addScaledVector(u.f,-2);S.P.ekle(a1.x,a1.y,a1.z,0,0,0,.4,.35,.6,.9,.92,.95,0)}
    if(oyun?.tip==='gorev'&&u.can<u.T.can*.35)S.P.duman(a1.copy(u.pos).addScaledVector(u.f,-6),.8,.12,1.3)};

  let son=performance.now(),t=0,ab=0;const pervaneli=()=>/HURKUS|AKINCI|TB2|AKSUNGUR/.test(UK);
  const kare=dt=>{t+=dt;const h=document.body.dataset.hal,ucuyor=h==='ucus';
    if(ucuyor){kosu+=dt;const c=u.c;
      if(!u.olu){const kX=(tus.KeyD||tus.ArrowRight?1:0)-(tus.KeyA||tus.ArrowLeft?1:0),kY=(tus.ArrowUp?1:0)-(tus.ArrowDown?1:0);c.ab=!!(tus.ShiftLeft||tus.ShiftRight||kd.ab);c.thr=clamp(c.thr+((tus.KeyW?1:0)-(tus.KeyS?1:0))*dt*.6);
        if(kY)fareli=false;
        if(fareli){if(!document.pointerLockElement){const e=v=>Math.abs(v)<.06?0:Math.sign(v)*Math.pow(Math.abs(v),1.4),x=dok?kx:fx,y=dok?ky:fy;ay-=e(x)*dt*1.5;ap=clamp(ap-e(y)*dt*1.2,-1.3,1.3);let d=ay-u.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));ay=u.yaw+clamp(d,-.95,.95);ap=clamp(ap,u.pitch-.8,u.pitch+.8)}
          nis.set(Math.sin(ay)*Math.cos(ap),Math.sin(ap),Math.cos(ay)*Math.cos(ap));if(Q.get('test')!=='elle')u.yonel(nis);if(kX){c.x=kX;c.y*=.6}}
        else{c.x=kX;c.y=kY;c.z=(tus.KeyE?0:0)-(tus.KeyQ?1:0)}
        u.adim(dt,!fareli);u.vel.copy(u.f).multiplyScalar(u.spd);
        if(u.pos.y-1.5<zemin(u.pos.x,u.pos.z))ol('Yere çarptın. Alçalırken burnunu erken kaldır.');
      }else{u.olu+=dt;if(u.olu>2.1&&!u.sn){if(oyun.tip==='serbest'){u.sn=1;perde(1);setTimeout(()=>{if(!oyun)return;const z=u.pos.z;yerlestir(z,260);u.sn=0;S.P.temiz();perde(0)},380)}else{const i=oyun.i,a=oyun.ad;u.sn=1;orta('Uçağı kaybettin',u.neden,'',[['Kaldığın yerden devam',()=>{u.sn=0;basla(i,a)}],['Baştan başla',()=>{u.sn=0;basla(i)}],['Menü',()=>{u.sn=0;menu()}]])}}}
      if(oyun?.tip==='gorev'){if(!u.olu)silahAdim(dt);gorevAdim(dt)}if(!u.olu)izler(dt);telsizAdim(dt)}
    else if(h==='menu'){u.pos.z+=dt*85;u.pos.x=lerp(u.pos.x,nehir(u.pos.z),.01);u.pos.y=360+6*Math.sin(t*.5);q.setFromEuler(new THREE.Euler(.03*Math.sin(t*.7),0,.10*Math.sin(t*.45)));u.q.copy(q);u.eksen();u.vel.set(0,0,85);u.c.thr=.5}
    if(dost){const e=1-Math.exp(-dt*1.6),g=a1.copy(u.pos).addScaledVector(u.sag,-55).addScaledVector(u.f,-30);g.y=Math.max(g.y+8,zemin(g.x,g.z)+40);dost.p.addScaledVector(u.vel,dt).lerp(g,e);dost.q.slerp(u.q,1-Math.exp(-dt*2.2));dost.m.position.copy(dost.p);dost.m.quaternion.copy(dost.q);dost.t-=dt;if(dost.t<=0&&ucuyor){dost.t=8+Math.random()*5;const x=S.hedef.find(h=>h.tur==='ucak'&&!h.olu&&h.pos.distanceTo(dost.p)<1700);if(x)S.fuzeAt(dost.p,u.spd,u.f,x,false,{don:1.3,guc:24})}}
    if(ucuyor||h==='menu')S.guncelle(dt,t);
    // kamera
    jet.position.copy(u.pos);jet.quaternion.copy(u.q);ab+=((u.c.ab&&u.T.ab>0&&!u.olu?1:.1+.2*u.c.thr)-ab)*(1-Math.exp(-dt*7));jet.burn(ab,t);jet.kontrol?.(-u.sx*.35,u.sy*.3);const burun=kam===1&&ucuyor&&!u.olu;if(!u.olu)jet.show(!burun);jet.updateMatrixWorld(true);
    const e=k=>1-Math.exp(-dt*k),n=S.sars*.9+(u.c.ab&&ucuyor?.035:0)+u.stall*.05;
    if(h==='menu'||h==='orta'&&!oyun){const a=t*.11+2.5,r=u.T.d*(W<H?1.55:1.12);cam.position.set(u.pos.x+Math.sin(a)*r,u.pos.y+r*.24,u.pos.z+Math.cos(a)*r);cam.up.set(0,1,0);cam.lookAt(u.pos);cam.fov=46;if(W>820)cam.setViewOffset(W,H,-W*.16,H*.06,W,H);else cam.setViewOffset(W,H,0,-H*.1,W,H)}
    else{cam.clearViewOffset();
      if(u.olu){cam.position.y+=dt*8;cam.up.set(0,1,0);cam.lookAt(u.pos)}
      else if(kam===2&&oyun?.tip==='serbest'){sinT-=dt;const D2=sinP.distanceTo(u.pos);if(sinT<=0||D2>620){sinT=6.5;const y=Math.random()<.5?-1:1;sinP.copy(u.pos).addScaledVector(u.f,u.spd*2.1).addScaledVector(a1.set(-u.f.z,0,u.f.x).normalize(),y*(22+Math.random()*26));sinP.y=Math.max(u.pos.y+u.f.y*u.spd*2.1+(Math.random()-.45)*26,zemin(sinP.x,sinP.z)+4)}cam.position.copy(sinP);cam.up.set(0,1,0);cam.lookAt(u.pos);cam.fov=clamp(Math.atan(u.T.d*1.5/Math.max(D2,1))*114.6,5,58)}
      else if(burun){cam.position.copy(u.pos).addScaledVector(u.f,u.T.d*.34).addScaledVector(u.ust,.7);cam.up.copy(u.ust);cam.lookAt(a1.copy(cam.position).addScaledVector(u.f,50));cam.fov=68}
      else{const d=u.T.d*(1.02+(u.spd-u.T.v0)*.0009);if(fareli&&!u.fig){camD.lerp(nis,e(9)).normalize();cu.lerp(a1.set(0,1,0),e(4)).normalize()}else{camD.lerp(u.f,e(5)).normalize();cu.lerp(u.ust,e(u.fig?.9:2.6)).normalize()}
        cp.copy(u.pos).addScaledVector(camD,-d).addScaledVector(cu,d*.24);cp.y=Math.max(cp.y,zemin(cp.x,cp.z)+3);cam.position.copy(cp);cam.up.copy(cu);cam.lookAt(a1.copy(cp).addScaledVector(camD,60));cam.fov=lerp(cam.fov,60+clamp((u.spd-u.T.v0)*.07,-4,12),e(3))}
      cam.position.x+=Math.sin(t*53)*n;cam.position.y+=Math.sin(t*47+1)*n;if(W<H)cam.fov=Math.min(cam.fov+14,82)}
    cam.updateProjectionMatrix();cam.updateMatrixWorld();D.guncelle(cam,u.pos,t);S.P.guncelle(t,H*pr*.5/Math.tan(cam.fov*Math.PI/360),D.U.uL.value);
    yaraT=Math.max(0,yaraT-dt*1.8);calT=Math.max(0,calT-dt*5);const U=gr.uniforms;U.uT.value=t%10;U.uK.value=ucuyor?u.gk:0;U.uY.value=ucuyor?Math.max(yaraT*.8,u.can<u.T.can*.3&&oyun?.tip==='gorev'?.35+.15*Math.sin(t*5):0):0;
    if(kareNo++%golgeAra===0)ren.shadowMap.needsUpdate=true;if(!window.T?.cizme)comp.render();
    if(ucuyor){const O=kare.O??={};Object.assign(O,{u,cam,S:oyun?.tip==='gorev'?S:null,nisan:fareli&&kam!==2?nis:null,sade:kam===2,hedef:hed,kilit,nokta,dusus:oyun?.tip==='gorev'?dusus:null,cal:calT,radar:!dok});O.yakinYer=O.uzerinde=false;if(O.dusus)for(const h of S.hedef)if(h.yer&&!h.olu){const d=h.pos.distanceTo(dusus);if(h.pos.distanceTo(u.pos)<2200)O.yakinYer=true;if(d<h.r+14)O.uzerinde=true}
      hudCiz(hg,W,H,O);uyT-=dt;if(O.S&&O.tehdit<1e8&&!u.olu){if(uyT<=0||O.tehdit<700)uyar(O.tehdit<650?'FÜZE YAKIN · FİŞEK AT':'FÜZE GELİYOR',.15);kare.b=(kare.b||0)-dt;if(kare.b<=0){kare.b=clamp(O.tehdit/2200,.09,.5);ses.cal('uyari')}}else if(u.stall>.4&&uyT<=0)uyar('HIZ DÜŞÜK · BURNU İNDİR',.15);if(uyT<=0)$('#uyari').textContent='';if(!u.olu)ses.motor(u,pervaneli(),burun)}};
  const dongu=()=>{const n=performance.now(),dt=Math.min(.05,(n-son)/1000);ayar((n-son)/1000);son=n;if(document.body.dataset.hal!=='orta'||!oyun)kare(dt);requestAnimationFrame(dongu)};

  // ısıtma: bütün gölgelendiriciler ve silah modelleri ilk ateşten önce derlensin
  ucakAc(UK);saatAc('gunduz');menu();S.yerHedef('radar',0,-2900,{});S.yerHedef('depo',40,-2900,{});S.dusmanUcak('av',V(0,380,-2900),{});S.dusmanUcak('as',V(60,380,-2900),{});S.fuzeAt(V(0,370,-2900),100,V(0,0,1),null,false);S.bombaAt(V(10,370,-2900),V());S.mermi(V(0,360,-2900),V(0,0,100),1,false);S.P.patla(V(0,360,-2890),1);reg(sc);saatAc('gunduz');bar(.93);await ara0();kare(.016);bar(.97);await ara0();for(const k in SAAT)saatAc(k);if(Q.has('test'))window.T={S,get u(){return u},basla,serbest,kare,TIP,ucakAc,giy,kap,menu,PAD,zemin,nehir,D,cam,get oyun(){return oyun},get mm(){return mm},kd,tus,fuzeBas,bombaBas,flareBas,figur,ileri,sonuc,nisan:(x,y)=>{ay=x;ap=y;fareli=true;fx=fy=0},get hed(){return hed},get kilit(){return kilit},ren,V,saatAc,get pr(){return pr},get kademe(){return kademe},halka:()=>halkalar[oyun?.hi]?.m.position,hafif,comp,bloom};
  menu();son=performance.now();document.body.classList.add('ready');if(Q.get('test')!=='dur')dongu();
}
boot().catch(e=>{console.error(e);$('#yukle p').textContent='Oyun açılamadı. Tarayıcında WebGL açık mı kontrol et.'});
