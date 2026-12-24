import * as THREE from 'three';
import {EffectComposer} from '../vendor/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from '../vendor/examples/jsm/postprocessing/RenderPass.js';
import {parla,PAR_U,PAR_F,tampon,derinlikAtla} from './parla.js';
import {ShaderPass} from '../vendor/examples/jsm/postprocessing/ShaderPass.js';
import {clamp,seg,smooth,win,glowUniforms} from './util.js';
import {loadJet} from './jet.js';
import {runway} from './runway.js';
import {strike} from './strike.js';
import {hangar} from './hangar.js';
import {studio} from './studio.js';
import {flight,drawHud} from './flight.js';
import {filo,SIRA,TL} from './filo.js';
import {ortamlar} from './ortam.js';
import {ARMS,ENG,FILO,DETAY,F16K} from './icerik.js';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ?p=3.2 tek kare test görüntüsü verir; #kaan gibi bir adres doğrudan o uçağın sitesini açar
const Q=new URLSearchParams(location.search),dbg=Q.has('p')?+Q.get('p'):null;
const low=matchMedia('(max-width:820px),(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LISTE=['F16',...SIRA],AD=['F-16',...FILO.map(a=>a.t.replace('BAYRAKTAR ',''))],BILGI=[F16K,...FILO];
const slug=k=>k.toLowerCase(),fromHash=()=>{const h=location.hash.slice(1).toLowerCase();return LISTE.find(k=>slug(k)===h)||null};
let SITE=Q.has('site')?Q.get('site'):fromHash();
// telefonda adres çubuğu açılıp kapanınca innerHeight değişir; kaydırma birimi ve tuval boyu sabit ölçüden alınır
const measure=u=>{const d=document.createElement('div');d.style.cssText='position:fixed;top:0;width:0;height:100'+u;document.body.append(d);const h=d.offsetHeight;d.remove();return h||innerHeight};
const F1=17.9,FEND=F1+.9,END=()=>SITE==='F16'?FEND:SITE?TL.END:0;
let VH=innerHeight;const unit=()=>{VH=low?measure('svh'):innerHeight;const e=END();$('#track').style.height=!SITE?'0px':low?(e+1)*VH+(measure('lvh')-VH)+'px':(e+1)*100+'vh'};unit();
if('scrollRestoration'in history)history.scrollRestoration='manual';

const tabs=(el,list,cb)=>{el.innerHTML=list.map((a,i)=>`<button type="button" aria-pressed="${!i}">${a.t}</button>`).join('');[...el.children].forEach((b,i)=>b.onclick=()=>cb(i))};
const press=(el,i)=>[...el.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
function arm(i){const a=ARMS[i];press($('#armTabs'),i);$('#armBody').innerHTML=`<div><h3>${a.n}</h3><p class="kick">${a.k}</p><p>${a.d}</p></div><dl>${a.s.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`}
tabs($('#armTabs'),ARMS,arm);arm(0);
let eng=-1;
function setEng(i){if(i===eng)return;eng=i;const a=ENG[i];press($('#engTabs'),i);$('#engBody').innerHTML=`<div class="row"><h3>${a.n}</h3><span>${a.b}</span></div><p>${a.d}</p>`;$$('#spots .spot').forEach((s,j)=>s.classList.toggle('on',j===i))}
const ENGP=[12.45,13.1,13.85,14.6];
$('#spots').innerHTML=ENG.map(a=>`<button class="spot" type="button" aria-label="${a.n}"><i></i><b>${a.t}</b></button>`).join('');
const go=p=>scrollTo({top:p*VH,behavior:calm?'auto':'smooth'});
tabs($('#engTabs'),ENG,i=>go(ENGP[i]));$$('#spots .spot').forEach((s,i)=>s.onclick=()=>go(ENGP[i]));setEng(0);
// ---------- hangarda yük seçimi (F-16)
const LOAD=[['Tanks','2 yakıt tankı',2660],['Bombs','2 JDAM',1850],['Stores','4 hava-hava füzesi',490]],loadOn={Tanks:1,Bombs:1,Stores:1};let onLoad=()=>{};
$('#loadBtns').innerHTML=LOAD.map(l=>`<button type="button" aria-pressed="true">${l[1]}</button>`).join('');
function showLoad(){const kg=11920+LOAD.reduce((a,l)=>a+(loadOn[l[0]]?l[2]:0),0),tw=131000/(kg*9.81);$('#loadKg').textContent=kg.toLocaleString('tr-TR')+' kg';$('#loadTw').textContent=tw.toFixed(2).replace('.',',');$('#loadBar').style.transform=`scaleX(${tw/1.3})`;$('#loadTip').textContent=tw>=1?'İtki ağırlıktan büyük: dikey tırmanırken bile hızlanabilir.':tw>.85?'Dengeli yük: çevik ama dikey tırmanışta hız kaybeder.':'Ağır yük: menzil ve vuruş gücü var, çeviklik azaldı.'}
[...$('#loadBtns').children].forEach((b,i)=>b.onclick=()=>{const k=LOAD[i][0];loadOn[k]^=1;b.setAttribute('aria-pressed',!!loadOn[k]);onLoad(k,!!loadOn[k]);showLoad()});showLoad();
// ---------- görüş modları
const MODES=['Normal','Gece görüşü','Termal'];let mode=+(Q.get('m')||0);
const setMode=i=>{mode=i%3;$('#mode span').textContent=MODES[mode];document.body.dataset.mode=mode};$('#mode').onclick=()=>setMode(mode+1);setMode(mode);

// ---------- siteye göre değişen metinler ve bölümler
const ORJ={hero:$('#hero').innerHTML,card:$('#card').innerHTML,turn:$('#turn').innerHTML};
const nums=s=>`<dl class="nums">${s.map(x=>`<div><dd>${x[1]}</dd><dt>${x[0]}</dt></div>`).join('')}</dl>`;
const EK={F16:'’yı',KAAN:'’ı',HURJET:'’i',HURKUS:'’u',KIZILELMA:'’yı',AKINCI:'’yı',TB2:'’yi',ANKA3:'’ü',AKSUNGUR:'’u'},ekA=k=>AD[LISTE.indexOf(k)]+EK[k];
let CH=[],PAN=[],hsI=-1;
function siteMetin(){
  const k=SITE,i=LISTE.indexOf(k);document.body.dataset.site=k?slug(k):'';document.body.classList.toggle('secimde',!k);
  $('#logoAd').textContent=k?AD[i]==='F-16'?'F-16 VIPER':AD[i]:'HANGAR';document.title=k?(k==='F16'?'F-16 Viper':BILGI[i].t)+' · Hangar':'Hangar · Uçağını seç';
  for(const q of $$('.pan')){q.style.opacity=0;q.style.visibility='hidden'}
  if(k==='F16'||!k){$('#hero').innerHTML=ORJ.hero;$('#card').innerHTML=ORJ.card;$('#turn').innerHTML=ORJ.turn;
    CH=[[0,'Giriş',0],[.9,'Tasarım ve biçim',2.5],[4.55,'Görev uçuşu',5.2],[7.8,'Mühimmat',9.1],[9.95,'Görev ve mürettebat',11],[12,'Mühendislik',12.45],[15,'Teknik özellikler',16.4],[F1,'Sıra sende',FEND]];
    PAN=[['#card',2,3],['#arms',8.45,9.85],['#crew',10.15,11.85],['#load2',10.15,11.85],['#eng',12.1,14.95],['#specs',15.45,17],['#turn',F1+.12,99]]}
  else{const a=FILO[i-1],d=DETAY[k];
    $('#hero').innerHTML=`<p class="mono">${a.k}</p><h1>${a.t.replace('BAYRAKTAR ','')}</h1><p>${d.alt}</p>`;
    $('#card').innerHTML=`<p class="mono">Tasarım</p><h2>${d.bas}</h2><p>${a.d}</p>${nums(a.s)}`;
    $('#tkEngTabs').innerHTML=d.o.map((o,j)=>`<button type="button">${String(j+1).padStart(2,'0')}</button>`).join('');[...$('#tkEngTabs').children].forEach((b,j)=>b.onclick=()=>go(TL.muh+.45+j*.7));
    $('#tkSpots').innerHTML=d.o.map((o,j)=>`<button class="spot" type="button" aria-label="${o[0]}"><i></i><b>${String(j+1).padStart(2,'0')}</b></button>`).join('');[...$('#tkSpots').children].forEach((b,j)=>b.onclick=()=>go(TL.muh+.45+j*.7));hsI=-1;
    $('#tkSpH').textContent='Rakamlarla '+a.t.replace('BAYRAKTAR ','');$('#tkSpDl').innerHTML=d.tb.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
    $('#turn').innerHTML=`<h2>Sıra sende.</h2><p>${ekA(k)} gün batımında dar bir vadide uçur: 14 kapı, tonoz ve takla serbest.</p><div class="btns"><button class="goFly big" type="button">${ekA(k)} uçur</button><button class="goSec" type="button">Başka uçak seç</button><button class="goOyun" type="button">Görev oyunu</button><button class="goTop" type="button">Baştan izle</button></div>`;
    CH=[[0,'Giriş',0],[TL.g0-.1,'Görev uçuşu',TL.g0+.35],[TL.kart,'Tasarım',TL.kart+.8],[TL.muh,'Mühendislik',TL.muh+.45],[TL.ozl,'Özellikler',TL.ozl+.6],[TL.son,'Sıra sende',TL.END]];
    PAN=[['#card',TL.kart+.35,TL.muh-.15],['#tkGor',TL.g0+.08,TL.g1-.08],['#tkEng',TL.muh+.15,TL.ozl-.05],['#tkSpecs',TL.ozl+.15,TL.son-.05],['#turn',TL.son+.15,99]]}
  PAN=PAN.map(([s,a,b])=>({el:$(s),a,b}));
  $('#nav').innerHTML=CH.map(c=>`<button type="button" aria-label="${c[1]}"><span>${c[1]}</span></button>`).join('');[...$('#nav').children].forEach((b,i)=>b.onclick=()=>go(CH[i][2]));
}
function setHs(i){if(i===hsI)return;hsI=i;const d=DETAY[SITE];if(!d)return;press($('#tkEngTabs'),i);const o=d.o[Math.max(0,i)];$('#tkEngBody').innerHTML=`<div class="row"><h3>${o[0]}</h3><span>${o[1]}</span></div><p>${o[2]}</p>`;[...$('#tkSpots').children].forEach((s,j)=>s.classList.toggle('on',j===i))}
// ---------- uçak seçme ekranı
let sel=Math.max(0,LISTE.indexOf((()=>{try{return localStorage.getItem('site')}catch{}})()||'F16'));
$('#seList').innerHTML=AD.map(a=>`<button type="button">${a}</button>`).join('');
function seGoster(){const b=BILGI[sel];press($('#seList'),sel);$('#seNo').textContent=`${sel+1} / ${LISTE.length}`;$('#seAd').textContent=b.t.replace('BAYRAKTAR ','');$('#seKick').textContent=b.k;$('#seNums').innerHTML=b.s.map(x=>`<div><dd>${x[1]}</dd><dt>${x[0]}</dt></div>`).join('');$('#seGo').textContent=AD[sel]+' sitesini aç';
  const L=$('#seList'),c=L.children[sel];L.scrollTo({left:c.offsetLeft-L.clientWidth/2+c.clientWidth/2,behavior:'smooth'})}
const adim=d=>{sel=(sel+d+LISTE.length)%LISTE.length;seGoster()};
[...$('#seList').children].forEach((b,i)=>b.onclick=()=>{sel=i;seGoster()});$('#seL').onclick=()=>adim(-1);$('#seR').onclick=()=>adim(1);seGoster();

async function boot(){
  const ren=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:dbg!==null});
  ren.toneMapping=THREE.NoToneMapping; // ton eşleme son geçişte, hepsi tek seferde
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.debug.checkShaderErrors=Q.has('hata');
  const bar=f=>$('#bar').style.transform=`scaleX(${f})`,tick=()=>new Promise(r=>setTimeout(r,0));
  await loadJet(low,f=>bar(f*.6));
  const {hangar:envT,acik:envA}=ortamlar(ren);
  const A={};
  // sahneler gerektikçe kurulur
  const BUILD={studio,runway,strike,hangar,filo},need=k=>{if(!A[k]){const s=A[k]=BUILD[k](low);s.scene.environment=envT;reg(s.scene)}return A[k]};
  // r160'ta ortam şiddeti sahnede değil malzemede
  const envI={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},mats=new Set();
  const reg=S=>S.traverse(o=>o.material&&[].concat(o.material).forEach(m=>{if(m.isMeshStandardMaterial){m.userData.e??=m.envMapIntensity;mats.add(m)}}));
  if(Q.has('dbg'))window.A=A;const f16Site=SITE==='F16';
  if(f16Site||dbg!==null){need('studio');bar(.75);await tick();need('runway');bar(.9);await tick()}
  need('filo');if(!f16Site&&SITE)await A.filo.load;
  if(dbg!==null||Q.has('bench')){need('strike');need('hangar');await A.filo.load}

  const gl=ren.getContext(),inf=gl.getExtension('WEBGL_debug_renderer_info'),weak=/Intel|UHD|Iris|Vega/i.test(inf?gl.getParameter(inf.UNMASKED_RENDERER_WEBGL):''); // dahili ekran kartı
  const comp=new EffectComposer(ren,tampon(ren,4));
  const rp=new RenderPass(A.filo.scene,A.filo.camera),PU=PAR_U(),bloom=parla(PU,.42,.9);
  const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new THREE.Vector2()},uMode:{value:0},uVin:{value:.75},uBul:{value:0},uPrev:{value:null},uMix:{value:0},...PU},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;${PAR_F}
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 K(vec2 q){vec3 x=min(texture2D(tDiffuse,q).rgb,vec3(50.));return x/(1.+x);}
      uniform float uT,uFade,uFlash,uMode,uVin,uBul,uMix;uniform sampler2D uPrev;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+1.),f.x),f.y);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=K(v);vec3 a=K(v+vec2(uPx.x,0.)),b=K(v-vec2(uPx.x,0.)),e=K(v+vec2(0.,uPx.y)),f=K(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,min(hi*1.06,.98));c=aces(c/(1.-c)+parla(v)); // kenar taşırmadan keskinleştir
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);c*=1.-uFade;if(uMix>.001)c=mix(c,texture2D(uPrev,v).rgb,uMix);gl_FragColor=vec4(c,1.);}`});
  comp.addPass(rp);comp.addPass(bloom);grade.material.toneMapped=false;comp.addPass(grade);
  let bekle0=null,snap=null,mixT=0,gecis='',anah0='',snapN=0;const _db=new THREE.Vector2(),_z=new THREE.Vector2();
  let W=1,H=1,pr=Math.min(devicePixelRatio,2);let floor=low?Math.max(Math.min(pr,1),pr*.8):Math.max(Math.min(pr,1),pr*.8); // netlik önce; ancak kare hızı düşerse en fazla %20 iner
  const size=()=>{W=innerWidth;H=low?measure('lvh'):innerHeight;ren.setPixelRatio(pr);ren.setSize(W,H,false);comp.setPixelRatio(pr);comp.setSize(W,H);grade.uniforms.uPx.value.set(1/(W*pr),1/(H*pr));ren.getDrawingBufferSize(_db);if(snap)snap.dispose();snap=new THREE.FramebufferTexture(_db.x,_db.y);grade.uniforms.uPrev.value=snap;mixT=0};size();addEventListener('resize',()=>{if(low&&innerWidth===W)return;const q=scrollY/VH;unit();size();if(low)scrollTo({top:q*VH,behavior:'instant'})});

  let p=dbg??scrollY/VH,last=performance.now(),t0=last,cur='',introT=dbg!==null||p>.3||calm?9:-.3,acc=0,n=0,slow=0,ci=-1,ci0='',frames=0,pv=sel,kar=0,sonra=null,fly=false;
  if(Q.has('intro'))introT=+Q.get('intro');
  const pick=p=>SITE!=='F16'?'filo':p<.85?'studio':p<4.55?'runway':p<9.95?'strike':p<12?'hangar':'studio';
  const dip=(c,a=.22,b=.28)=>p<c?smooth(seg(p,c-a,c)):1-smooth(seg(p,c,c+b));
  // site değişimi: kısa kararma, kaydırma başa, metinler yenilenir
  const siteAc=(k,anim=true)=>{const yap=()=>{SITE=k;try{if(k)localStorage.setItem('site',k)}catch{}if(location.hash!==(k?'#'+slug(k):''))history.pushState(null,'',k?'#'+slug(k):location.pathname+location.search);
      siteMetin();unit();scrollTo({top:0,behavior:'instant'});p=0;introT=calm?9:-.3;if(k==='F16'){need('studio');need('runway')}ci0='';last=performance.now()};
    if(!anim||calm){yap();return}sonra=yap};
  addEventListener('popstate',()=>{const k=fromHash();if(k!==SITE)siteAc(k)});
  // Isıtma: gölgelendiriciler asıl çizim hedefiyle derlenir, dokular kaydırma başlamadan teker teker yüklenir
  const texs=S=>{const s=new Set();S.traverse(o=>o.material&&[].concat(o.material).forEach(m=>{for(const q of['map','bumpMap'])if(m[q]?.image)s.add(m[q])}));return s},hot=new Set(),tiny=new THREE.WebGLRenderTarget(48,32,{type:THREE.HalfFloatType,samples:4});
  const STOPS={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],
    filo:[()=>A.filo.secim(0,0,1.8,0),...SIRA.map(k=>()=>A.filo.site(k,1,0,1.8,9,DETAY[k].o)),...Array.from({length:32},(_,i)=>()=>A.filo.kare(i>>2,((i&3)+.3)/4,0,1.8)),()=>A.filo.kare(5,(2+2.65)/4,0,1.8),()=>A.filo.kare(3,3.25/4,0,1.8)]};
  const ciz=(s,p,t,asp)=>s.update(p,t,asp)||0;
  const warm=async(k,pause)=>{const s=need(k);if(s.load)await s.load;await pause();if(s.prep)for(let i=0;i<8;i++){s.prep(i);await pause()}ren.setRenderTarget(comp.renderTarget1);const j=ren.compileAsync(s.scene,s.camera);ren.setRenderTarget(null);await Promise.race([j.catch(()=>{}),new Promise(r=>setTimeout(r,document.body.classList.contains('ready')?20000:1500))]);for(const x of texs(s.scene))if(!hot.has(x)){hot.add(x);ren.initTexture(x);await pause()}
    for(const q of STOPS[k]){if(fly)break;if(cur!==k||k==='filo'||dbg!==null||!document.body.classList.contains('ready')){const kur=()=>{if(typeof q==='function')q();else ciz(s,q,0,1.8);s.camera.updateMatrixWorld()};const n0=ren.info.programs.length;kur();ren.setRenderTarget(tiny);const j=ren.compileAsync(s.scene,s.camera);ren.setRenderTarget(null);if(ren.info.programs.length>n0){if(k==='filo')s.yenile();await Promise.race([j.catch(()=>{}),new Promise(r=>setTimeout(r,20000))]);if(fly)break;await pause();kur()}const t0=performance.now();ren.shadowMap.needsUpdate=true;ren.setRenderTarget(tiny);ren.render(s.scene,s.camera);ren.setRenderTarget(null);if(k==='filo')s.yenile();if(Q.has('olc'))(window.OLC??=[]).push([k,STOPS[k].indexOf(q),Math.round(performance.now()-t0),ren.info.programs.length-n0])}await pause()}};
  if(dbg===null&&!Q.has('fly')&&f16Site)await Promise.race([(async()=>{await warm('studio',tick);await warm('runway',tick)})().catch(console.warn),new Promise(r=>setTimeout(r,4000))]);bar(1);
  const idle=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(()=>r(),{timeout:400}):setTimeout(r,60));
  // hangarda gezinilirken diğer sahneler hazırlanmaz: son dokunuştan sonra 4 saniye sakinlik beklenir
  let sonEl=performance.now();for(const e of['pointerdown','click','keydown','wheel'])addEventListener(e,()=>{sonEl=performance.now()},{passive:true,capture:true});
  const sakin=async()=>{while(document.body.classList.contains('secimde')&&performance.now()-sonEl<4000)await new Promise(r=>setTimeout(r,300));await idle()};
  let sira=null;if(dbg===null)setTimeout(async()=>{await sira;for(const k of f16Site?['strike','hangar','filo']:['filo','studio','runway','strike','hangar']){await sakin();await warm(k,sakin).catch(console.warn)}tiny.dispose()},2600);

  const done=()=>{if(dbg===null||++frames<=3)return false;const c=$('#c'),i=new Image();i.src=c.toDataURL('image/jpeg',.95);i.style.cssText='position:fixed;inset:0;width:100vw;height:100vh';$('#load').remove();c.replaceWith(i);return true};
  // her sahne kendi çözünürlüğünü bulur: yavaşsa kademeli düşer, hızlıysa tam netlikte kalır
  // hafif mod: kare hızı düşük kalırsa sırayla kenar yumuşatma azalır, ışıma kapanır, çözünürlük tabanı iner; tarayıcı hatırlar
  let kademe=0,agir=0,kareNo=0,yavas=0,iyi=0,cikis=0;
  // gölge her karede değil, güce göre 1-6 karede bir çizilir; sahne değişince hemen
  ren.shadowMap.autoUpdate=false;const golge=()=>{if(kareNo++%[1,3,4,5,6][kademe]===0)ren.shadowMap.needsUpdate=true;derinlikAtla(ren,comp)};
  const hafif=k=>{k=Math.min(4,k);if(k<=kademe)return;kademe=k;try{localStorage.setItem('hafif',k)}catch{}
    const ms=k>=3?0:k>=1?2:4;for(const rt of[comp.renderTarget1,comp.renderTarget2])if(rt.samples!==ms){rt.samples=ms;rt.dispose()}
    bloom.enabled=k<3;if(k>=2)floor=Math.min(floor,k>=4?.6:k>=3?.7:.8)};{let k0=0;try{if(Q.has('tam'))localStorage.removeItem('hafif');k0=+(localStorage.getItem('hafif')||0)}catch{}hafif(Math.max(k0,weak?1:0))}
  const top=weak?Math.min(pr,1):pr,PR={};if(top!==pr){floor=Math.min(floor,.85);pr=top;size()}const setPr=v=>{if(Math.abs(v-pr)>.01){pr=v;size()}},tune=dt=>{if(document.hidden)return;if(dt>.09){if(++yavas<3)return}else yavas=0;acc+=dt;if(++n>=(yavas?4:20)){const ms=acc/n*1000,sn=kademe<2?18:20.5;if(ms>sn&&pr<=floor+.01&&(++agir>2||ms>30)){hafif(kademe+1);agir=0}else if(ms<sn-1.5)agir=0;if(ms>sn&&pr>floor){if(++slow>1||ms>28){PR[cur]=Math.max(floor,pr*(ms>28?.78:.88));setPr(PR[cur]);slow=0}}else slow=0;if(ms<11&&pr<top-.01&&cikis<3){if(++iyi>5){iyi=0;cikis++;PR[cur]=Math.min(top,pr*1.12);setPr(PR[cur])}}else iyi=0;acc=n=0}},swap=k=>{if(PR[cur]&&!PR[k])PR[k]=Math.min(top,PR[cur]*1.15);cur=k;acc=n=slow=0;kareNo=0;setPr(PR[k]??top)};
  onLoad=(k,on)=>A.hangar?.setLoad(k,on);
  // ---------- uçuş modu
  const hud=$('#hud'),hg=hud.getContext('2d'),keysOn={};let FL=null,black=0;
  const ctl=()=>{const s=FL.st,k=(a,b)=>(keysOn[a]?1:0)-(keysOn[b]?1:0),x=k('ArrowRight','ArrowLeft')+k('KeyD','KeyA'),y=k('ArrowUp','ArrowDown')+k('KeyW','KeyS');if(x||y||ctl.key){s.ix=clamp(x,-1,1);s.iy=clamp(y,-1,1);ctl.key=!!(x||y)}s.iz=k('KeyE','KeyQ');s.ab=!!(keysOn.ShiftLeft||keysOn.ShiftRight||keysOn.Space||ctl.ab)};
  let UK=(()=>{try{return localStorage.getItem('ucak')||'F16'}catch{return'F16'}})();const bkey=()=>UK==='F16'?'f16-en-iyi':'en-iyi-'+UK,best=()=>{try{return+localStorage.getItem(bkey())||0}catch{return 0}},say=s=>s.toFixed(1).replace('.',',')+' sn';
  const brief=(title,text,btn)=>{$('#flyMsg h2').textContent=title;$('#flyMsg .say').textContent=text;$('#flyGo').textContent=btn;$('#flyBest').textContent=best()?'En iyi skorun: '+say(best()):'';$('#flyMsg').hidden=false};
  $('#flyPick').innerHTML=AD.map(a=>`<button type="button">${a}</button>`).join('');
  const sec=async k=>{UK=k;try{localStorage.setItem('ucak',k)}catch{}press($('#flyPick'),LISTE.indexOf(k));if(k==='F16')FL.ucak('F16');else{const s=need('filo');$('#flyGo').disabled=true;await s.load;FL.ucak(k,s.ucak(k));reg(FL.scene);mats.forEach(m=>m.envMapIntensity=m.userData.e*envI.flight);$('#flyGo').disabled=false}document.body.classList.toggle('noab',!FL.tip().ab);$('#flyBest').textContent=best()?'En iyi skorun: '+say(best()):'';FL.reset();FL.st.mode='hazir'};
  [...$('#flyPick').children].forEach((b,i)=>b.onclick=()=>{sec(LISTE[i]);b.blur()});
  const enter=k=>{if(typeof k!=='string')k=SITE||LISTE[sel];if(!FL){FL=flight(low,envT);FL.scene.environment=envT;A.flight=FL;reg(FL.scene);FL.cockpit.load.then(()=>{reg(FL.scene);const G=FL.cockpit.G;G.position.copy(FL.camera.position);G.visible=true;ren.setRenderTarget(tiny);ren.render(FL.scene,FL.camera);ren.setRenderTarget(null);G.visible=false});
      FL.onEnd=ok=>setTimeout(()=>{if(!fly)return;const s=FL.st,miss=FL.n-s.hit,tot=s.time+miss*5;if(ok){const b=best(),rec=!b||tot<b;if(rec)try{localStorage.setItem(bkey(),tot)}catch{}brief(rec?'Yeni rekor!':'Parkur bitti',`${s.hit}/${FL.n} kapı, skor ${say(tot)}`+(miss?` (kaçan her kapı +5 sn).`:'.')+(s.figur?` ${s.figur} figür yaptın.`:''),'Tekrar uç')}else brief('Uçağı kaybettin',s.vrille?'Uçak viteye girdi ve toparlanamadı. Kumandayı bırak, burnu aşağı ver, gazı aç.':`${s.hit} kapı geçtin. Vadide alçal ama yere yaklaşınca burnu kaldır.`,'Tekrar dene')},ok?700:1400)}
    fly=true;document.body.classList.add('flying');FL.st.mode='hazir';FL.reset();FL.st.mode='hazir';brief('Vadi parkuru',`Uçağını seç. ${FL.n} kapıdan geç, yere çarpma, en kısa sürede bitir.`,'Kalkış');sec(k);$('#flyGo').focus()};
  const leave=()=>{A.filo?.yenile?.();fly=false;black=0;document.body.classList.remove('flying','dead');$('#flyMsg').hidden=true;last=performance.now()};
  document.addEventListener('click',e=>{const b=e.target.closest('.goFly,.goSec,.goTop,.goOyun');if(!b)return;if(b.classList.contains('goOyun')){location.href='oyun/';return}if(b.classList.contains('goFly'))enter();else if(b.classList.contains('goSec'))siteAc(null);else go(0)});
  $('#seGo').onclick=()=>siteAc(LISTE[sel]);$('#seFly').onclick=()=>enter(LISTE[sel]);
  $('#flyExit').onclick=leave;$('#flyGo').onclick=()=>{FL.reset();$('#flyMsg').hidden=true;$('#flyGo').blur()};$('#flyView').onclick=e=>{FL.toggleView();e.currentTarget.blur()};
  for(const[id,f]of[['#flyRoll','tonoz'],['#flyLoop','takla']])$(id).onpointerdown=e=>{e.preventDefault();e.stopPropagation();FL?.figur(f)};
  addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat)setMode(mode+1);
    if(!fly){if(!SITE){if(e.code==='ArrowRight'){adim(1);e.preventDefault()}else if(e.code==='ArrowLeft'){adim(-1);e.preventDefault()}else if(e.code==='Enter'&&!e.target.closest('button'))siteAc(LISTE[sel])}return}
    if(e.code==='Escape')return leave();if(e.code==='KeyC'&&!e.repeat)FL.toggleView();if(e.code==='KeyR'&&!e.repeat)FL.figur('tonoz');if(e.code==='KeyT'&&!e.repeat)FL.figur('takla');keysOn[e.code]=true;if($('#flyMsg').hidden&&/Arrow|Space/.test(e.code))e.preventDefault()});
  addEventListener('keyup',e=>keysOn[e.code]=false);addEventListener('blur',()=>{for(const k in keysOn)keysOn[k]=false});
  // seçim ekranında tekerlek ve parmakla sürükleme uçak değiştirir
  let wt=0,sx0=null;addEventListener('wheel',e=>{if(SITE||fly)return;const n=performance.now();if(n-wt<450||Math.abs(e.deltaY)+Math.abs(e.deltaX)<8)return;wt=n;adim((Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)>0?1:-1)},{passive:true});
  addEventListener('pointerdown',e=>{sx0=!SITE&&!fly&&!e.target.closest('button')?e.clientX:null});addEventListener('pointerup',e=>{if(sx0===null)return;const d=e.clientX-sx0;sx0=null;if(Math.abs(d)>45)adim(d<0?1:-1)});
  let t0x=0,t0y=0;const pad=$('#fly');
  pad.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('button')){t0x=e.clientX;t0y=e.clientY}});
  pad.addEventListener('pointermove',e=>{if(!FL||ctl.key||e.target.closest('button'))return;const r=Math.min(W,H),s=FL.st,cv=x=>Math.sign(x)*Math.pow(Math.min(1,Math.abs(x)),1.35);if(e.pointerType==='mouse'){s.ix=cv((e.clientX-W/2)/(r*.48));s.iy=cv(-(e.clientY-H/2)/(r*.44))}else{s.ix=cv((e.clientX-t0x)/(r*.28));s.iy=cv(-(e.clientY-t0y)/(r*.28))}});
  pad.addEventListener('pointerup',e=>{if(FL&&e.pointerType!=='mouse'&&!e.target.closest('button'))FL.st.ix=FL.st.iy=0});
  pad.addEventListener('wheel',e=>{FL.st.thr=clamp(FL.st.thr-e.deltaY*.0006);e.preventDefault()},{passive:false});
  const ab=$('#flyAb');ab.onpointerdown=e=>{ctl.ab=true;ab.setPointerCapture(e.pointerId)};ab.onpointerup=ab.onpointercancel=()=>ctl.ab=false;
  const sizeHud=()=>{const d=Math.min(devicePixelRatio,2);if(hud.width!==W*d|0||hud.height!==H*d|0){hud.width=W*d|0;hud.height=H*d|0}hg.setTransform(d,0,0,d,0,0)};
  const flyFrame=(dt,t)=>{
    const s=FL.st,asp=W/H;if(cur!=='flight'){swap('flight');mats.forEach(m=>m.envMapIntensity=m.userData.e*envI.flight);rp.scene=FL.scene;rp.camera=FL.camera}
    ctl();FL.update(dt,t,asp);FL.camera.aspect=asp;FL.camera.updateProjectionMatrix();FL.camera.updateMatrixWorld();glowUniforms.uH.value=H*pr*.5/Math.tan(FL.camera.fov*Math.PI/360);
    const u=grade.uniforms,gk=s.gk||0;u.uT.value=t%10;u.uFlash.value=0;u.uBul.value=0;u.uVin.value=.75+gk*.9;black=s.mode==='carpti'?Math.min(1,black+dt/.09):Math.max(0,black-dt/.6);u.uFade.value=Math.max(black,gk*.35);document.body.classList.toggle('dead',s.mode==='carpti');u.uMode.value=mode;bloom.strength=.28;golge();comp.render();
    sizeHud();drawHud(hg,W,H,FL,mode>0);$('#flyNum').textContent=s.mode==='sayim'?Math.ceil(s.count):'';$('#flyStat').textContent=`${s.hit}/${FL.n} kapı · ${say(s.time)}`;$('#flyUyari').textContent=s.mode==='ucus'?s.uyari||'':'';
  };

  const frame=()=>{
    const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;const t=dbg!==null?+(Q.get('t')||3):(now-t0)/1000;
    if(fly){flyFrame(dbg!==null?.016:dt,t);if(done())return;tune(dt);return requestAnimationFrame(frame)}
    // geçiş kararması: önce kararır, site değişir, sonra açılır
    if(sonra){kar=Math.min(1,kar+dt/.3);if(kar>=1){sonra();sonra=null}}else kar=Math.max(0,kar-dt/.5);
    const u=grade.uniforms,asp=W/H;let flash=0;u.uT.value=t%10;
    if(!SITE){ // ---------- hangar: uçak seçimi
      const s=need('filo');s.scene.environment=envT;if(cur!=='filo'){swap('filo');mats.forEach(m=>m.envMapIntensity=m.userData.e*envI.filo);rp.scene=s.scene;rp.camera=s.camera}
      const d=sel-pv;pv+=d*(1-Math.exp(-dt*5));if(Math.abs(d)<.001)pv=sel;s.camera.userData.pr=pr;s.secim(pv,t,asp,dt);
      s.camera.aspect=asp;s.camera.updateProjectionMatrix();s.camera.updateMatrixWorld();glowUniforms.uH.value=H*pr*.5/Math.tan(s.camera.fov*Math.PI/360);
      if(introT<9)introT+=dt/2.3;u.uFlash.value=0;u.uMode.value=mode;u.uBul.value=0;u.uVin.value=.28;u.uFade.value=Math.max(kar,1-smooth(clamp(introT*1.6)));bloom.strength=.12;golge();comp.render();
      {const yok=sel>0&&(!s.ready||s.gizli);if(yok!==bekle0){bekle0=yok;$('#seWait').textContent=yok?'Uçak hazırlanıyor…':'';$('#seGo').disabled=yok}}
      if(done())return;tune(dt);return requestAnimationFrame(frame)}
    const E=END(),goal=dbg??clamp(scrollY/VH,0,E);p+=(goal-p)*(calm?1:1-Math.exp(-dt*6));if(Math.abs(goal-p)<.0004)p=goal;
    if(introT<9&&!Q.has('intro'))introT+=dt/2.3;
    const k=pick(p),s=need(k),F=SITE==='F16',hero=F?p<.85:p<1;
    if(k!==cur){swap(k);mats.forEach(m=>m.envMapIntensity=m.userData.e*envI[k]);rp.scene=s.scene;rp.camera=s.camera}
    s.camera.userData.pr=pr;
    if(F){if(hero){s.intro(clamp(introT),asp);s.jet.show(introT<1)}else{if(s.jet)s.jet.show(true);flash=ciz(s,p,t,asp)}}
    else if(s.ready)flash=s.site(SITE,p,t,asp,introT,DETAY[SITE].o);
    s.camera.aspect=asp;s.camera.updateProjectionMatrix();s.camera.updateMatrixWorld();glowUniforms.uH.value=H*pr*.5/Math.tan(s.camera.fov*Math.PI/360);
    const gor=!F&&(s.yer==='gorev'||s.yer==='giris');if(!F)s.scene.environment=gor?envA:envT;
    u.uFlash.value=flash*.85;u.uMode.value=gor&&s.mode&&!mode?s.mode:mode;u.uBul.value=F?0:s.bulut||0;
    u.uFade.value=Math.max(kar,F?0:s.ready?s.fade:1,!F&&introT<0?1:0);
    // sahne değişince kararma yerine son kare yumuşakça yenisine karışır
    const anah=F?k+'|'+[.85,4.55,9.95,12,15,F1].filter(c=>p>=c).length:SITE+'|'+s.yer+'|'+(s.yer==='gorev'?s.sah:'');if(gecis&&anah!==gecis&&snap&&t>.5)mixT=1;gecis=anah;u.uMix.value=smooth(clamp(mixT));mixT=Math.max(0,mixT-dt/.9);
    u.uVin.value=gor?.18:.45;bloom.strength=F?(k==='hangar'?.1:hero?.25:.36):gor?(SITE==='ANKA3'||SITE==='KAAN'?.26:.14):.12;
    if(anah0!==gecis){anah0=gecis;kareNo=0}golge();comp.render();if(mixT<=0&&snap&&++snapN%(kademe?12:5)===0)ren.copyFramebufferToTexture(_z,snap); // geçiş için son kare: her 5 karede bir yeter
    // arayüz
    const ti=hero&&introT>(F?1:.55)?1-smooth(seg(p,.15,.6)):0,h=$('#hero');h.style.opacity=ti;h.style.visibility=ti>0?'visible':'hidden';h.classList.toggle('in',introT>(F?1.05:.6));
    for(const q of PAN){const o=win(p,q.a,q.b,.22);q.el.style.opacity=o;q.el.style.visibility=o>.01?'visible':'hidden';q.el.style.setProperty('--y',(1-o)*(p<(q.a+q.b)/2?26:-26)+'px')}
    if(F){setEng(p<12.75?0:p<13.45?1:p<14.2?2:3);const so=win(p,12.35,14.9,.2);$('#spots').style.opacity=so;$('#spots').style.visibility=so>.01?'visible':'hidden';
      if(so>.01)$$('#spots .spot').forEach((b,i)=>{const[x,y]=A.studio.project(i,W,H);b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle('off',!A.studio.facing(i))});$('#hedef').style.opacity=0;$('#tkSpots').style.visibility='hidden'}
    else{$('#spots').style.visibility='hidden';if(gor){$('#tkSah').textContent=s.sah;$('#tkHud').textContent=s.hud}$('#hedef').style.opacity=gor?s.kilit||0:0;$('#hedef').classList.toggle('on',gor&&(s.kilit||0)>.95);
      if(s.hs>=0)setHs(s.hs);const so=win(p,TL.muh+.1,TL.ozl-.05,.2),T=$('#tkSpots');T.style.opacity=so;T.style.visibility=so>.01?'visible':'hidden';
      if(so>.01&&s.ready)[...T.children].forEach((b,i)=>{const[x,y,f]=s.nokta(SITE,i,W,H);b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle('off',!f)})}
    let c=0;CH.forEach((a,i)=>{if(p>=a[0])c=i});
    if(c+''!==ci0){ci0=c+'';ci=c;[...$('#nav').children].forEach((b,i)=>b.setAttribute('aria-current',i===c));$('#next').textContent=c===0?'Aşağı kaydır':c<CH.length-1?CH[c+1][1]:'Başa dön'}
    $('#foot').style.opacity=introT>1.3||p>.5?1:0;
    if(Q.has('bench')&&introT>=9&&(F||s.ready)){if(window.BENCH)return;const b=new Uint8Array(4),ara=()=>new Promise(r=>setTimeout(r,0));
      const c=()=>{if(F)ciz(s,p,t,asp);else s.site(SITE,p,t,asp,9,DETAY[SITE].o);golge();comp.render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b)};
      const N=()=>{},V=[['tam',N,N]],gor=o=>{let h=[];return[()=>{h=[];o.traverse(q=>{h.push([q,q.layers.mask]);q.layers.mask=0})},()=>h.forEach(([q,m])=>q.layers.mask=m)]};
      const be=bloom.enabled;V.push(['parlama yok',()=>bloom.enabled=false,()=>bloom.enabled=be],['golge yok',()=>kareNo=1e6+1,()=>kareNo=1],['bos',()=>comp.render=()=>{ren.setRenderTarget(null);ren.clear()},()=>delete comp.render]);
      const gl0=s.scene.children.filter(o=>o.visible&&!o.isLight).map(o=>{let n=0;o.traverseVisible(q=>{if(q.isMesh)n+=(q.geometry.index||q.geometry.attributes.position).count/3});return[o,n]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
      for(const[o,n]of gl0.slice(0,5).concat(gl0.slice(5).filter(x=>x[0].material&&x[0].material.type==='ShaderMaterial').slice(0,3)))V.push(['-'+(o.name||o.material?.type||o.type)+' '+(n|0),...gor(o)]);const sm=v=>()=>{for(const r of[comp.renderTarget1,comp.renderTarget2])if(r.samples!==v){r.samples=v;r.dispose()}},ms=comp.renderTarget1.samples,x0=()=>s.scene.visible=false,x1=()=>s.scene.visible=true,ge=()=>{grade.enabled=false},ga=()=>{grade.enabled=true};
      V.push(['kenar 0',sm(0),sm(ms)],['bos+kenar 0',()=>{x0();sm(0)()},()=>{x1();sm(ms)()}],['bos, son gecis yok',()=>{x0();ge();rp.renderToScreen=false},()=>{x1();ga()}],['bos, prev yok',()=>{x0();grade.uniforms.uPrev.value=null},()=>{x1();grade.uniforms.uPrev.value=snap}]);V.push(['-hepsi',()=>s.scene.visible=false,()=>s.scene.visible=true]);
      const R=V.map(()=>[]);window.BENCH=[[p,W+'x'+H+'@'+pr,'hafif '+kademe,'ms '+comp.renderTarget1.samples]];
      (async()=>{for(let i=0;i<30;i++)c();for(let r=0;r<11;r++){for(let i=0;i<V.length;i++){V[i][1]();c();const a=performance.now();c();c();c();R[i].push((performance.now()-a)/3);V[i][2]()}await ara()}
        V.forEach((v,i)=>{const q=R[i].sort((a,b)=>a-b);window.BENCH.push([v[0],q[5].toFixed(1),'en iyi '+q[0].toFixed(1)])});window.BENCH.push(['son'])})();return}
    if(done())return;tune(dt);
    requestAnimationFrame(frame);
  };
  $('#foot').onclick=()=>go(ci<CH.length-1?CH[ci+1][2]:0);
  $('#logo').onclick=e=>{e.preventDefault();if(SITE)siteAc(null)};
  siteMetin();unit();if(SITE)scrollTo({top:(dbg??0)*VH,behavior:'instant'});
  // ilk karede görünecek her şey hep birlikte ve sayfayı kilitlemeden derlenir
  if(dbg===null&&!Q.has('fly')&&!f16Site){const s=A.filo,sn=innerWidth/innerHeight;if(SITE)s.site(SITE,0,0,sn,0,DETAY[SITE].o);else s.secim(sel,0,sn,0);s.scene.updateMatrixWorld();s.camera.updateMatrixWorld();ren.setRenderTarget(comp.renderTarget1);const j=ren.compileAsync(s.scene,s.camera);ren.setRenderTarget(null);await Promise.race([j.catch(()=>{}),new Promise(r=>setTimeout(r,15000))]);s.yenile()}
  // hangarda diğer uçaklar boyaları ve ekran kartı kodları hazır olunca görünür, o sırada F-16 akıcı döner
  if(!SITE&&dbg===null){const s=A.filo;s.gizli=true;sira=(async()=>{await s.load;for(let i=0;i<8;i++){s.prep(i);await idle()}ren.setRenderTarget(comp.renderTarget1);const j=ren.compileAsync(s.scene,s.camera);ren.setRenderTarget(null);await Promise.race([j,new Promise(r=>setTimeout(r,20000))]);for(const x of texs(s.scene))if(!hot.has(x)){hot.add(x);ren.initTexture(x);await idle()}})().catch(console.warn).finally(()=>s.gizli=false)}
  document.body.classList.add('ready');last=performance.now();
  if(Q.has('fly')){enter(Q.get('ucak')||undefined);window.FL=FL;if(+Q.get('fly')>0){FL.debug(+Q.get('fly'));if(Q.has('v')){FL.toggleView();FL.cockpit.load.then(()=>{frames=0;frame()})}$('#flyMsg').hidden=true;if(Q.has('v'))return}}
  frame();
}
boot().catch(e=>{console.error(e);$('#load').innerHTML='<p>3D sahne açılamadı. Siteyi <b>BASLAT.bat</b> ile açtığından ve tarayıcında WebGL’in açık olduğundan emin ol.</p>'});
