import * as THREE from 'three';
import {EffectComposer} from '../vendor/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from '../vendor/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from '../vendor/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from '../vendor/examples/jsm/postprocessing/ShaderPass.js';
import {clamp,seg,smooth,win,glowUniforms} from './util.js';
import {loadJet} from './jet.js';
import {runway} from './runway.js';
import {strike} from './strike.js';
import {hangar} from './hangar.js';
import {studio} from './studio.js';
import {flight,drawHud} from './flight.js';
import {filo,SIRA} from './filo.js';
import {ARMS,ENG,FILO} from './icerik.js';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ?p=3.2 tek kare test görüntüsü verir
const Q=new URLSearchParams(location.search),dbg=Q.has('p')?+Q.get('p'):null;
const low=matchMedia('(max-width:820px),(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// telefonda adres çubuğu açılıp kapanınca innerHeight değişir; kaydırma birimi ve tuval boyu sabit ölçüden alınır
const measure=u=>{const d=document.createElement('div');d.style.cssText='position:fixed;top:0;width:0;height:100'+u;document.body.append(d);const h=d.offsetHeight;d.remove();return h||innerHeight};
let VH=innerHeight;const F0=17.9,FN=3.6,F1=F0+FN*8,END=F1+.9,unit=()=>{VH=low?measure('svh'):innerHeight;$('#track').style.height=low?(END+1)*VH+(measure('lvh')-VH)+'px':(END+1)*100+'vh'};unit();
if('scrollRestoration'in history)history.scrollRestoration='manual';

const tabs=(el,list,cb)=>{el.innerHTML=list.map((a,i)=>`<button type="button" aria-pressed="${!i}">${a.t}</button>`).join('');[...el.children].forEach((b,i)=>b.onclick=()=>cb(i))};
const press=(el,i)=>[...el.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
function arm(i){const a=ARMS[i];press($('#armTabs'),i);$('#armBody').innerHTML=`<div><h3>${a.n}</h3><p class="kick">${a.k}</p><p>${a.d}</p></div><dl>${a.s.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`}
tabs($('#armTabs'),ARMS,arm);arm(0);
let eng=-1;
function setEng(i){if(i===eng)return;eng=i;const a=ENG[i];press($('#engTabs'),i);$('#engBody').innerHTML=`<div class="row"><h3>${a.n}</h3><span>${a.b}</span></div><p>${a.d}</p>`;$$('.spot').forEach((s,j)=>s.classList.toggle('on',j===i))}
const ENGP=[12.45,13.1,13.85,14.6];
$('#spots').innerHTML=ENG.map(a=>`<button class="spot" type="button" aria-label="${a.n}"><i></i><b>${a.t}</b></button>`).join('');
const go=p=>scrollTo({top:p*VH,behavior:calm?'auto':'smooth'});
tabs($('#engTabs'),ENG,i=>go(ENGP[i]));$$('.spot').forEach((s,i)=>s.onclick=()=>go(ENGP[i]));setEng(0);

// [başlangıç, ad, tıklanınca gidilecek yer]
const CH=[[0,'Giriş',0],[.9,'Tasarım ve biçim',2.5],[4.55,'Görev uçuşu',5.2],[7.8,'Mühimmat',9.1],[9.95,'Görev ve mürettebat',11],[12,'Mühendislik',12.45],[15,'Teknik özellikler',16.4],[F0,'Türk uçakları',F0+FN*.2],[F1,'Sıra sende',END]];
$('#nav').innerHTML=CH.map(c=>`<button type="button" aria-label="${c[1]}"><span>${c[1]}</span></button>`).join('');
[...$('#nav').children].forEach((b,i)=>b.onclick=()=>go(CH[i][2]));
let fi=-1;$('#filoTabs').innerHTML=FILO.map(a=>`<button type="button">${a.t.replace('BAYRAKTAR ','')}</button>`).join('');const goFilo=i=>go(F0+FN*(i+.2));[...$('#filoTabs').children].forEach((b,i)=>b.onclick=()=>goFilo(i));$$('.goFilo').forEach(b=>b.onclick=()=>goFilo(0));
function setFilo(i){if(i===fi)return;fi=i;const a=FILO[i],T=$('#filoTabs'),b=T.children[i];press(T,i);T.scrollTo({left:b.offsetLeft-T.offsetLeft-40,behavior:'smooth'});$('#filoBody').innerHTML=`<p class="kick">${a.k}</p><h2>${a.t}</h2><p>${a.d}</p><dl class="nums">${a.s.map(x=>`<div><dd>${x[1]}</dd><dt>${x[0]}</dt></div>`).join('')}</dl>`}setFilo(0);
$('#logo').onclick=e=>{e.preventDefault();go(0)};
// ---------- hangarda yük seçimi
const LOAD=[['Tanks','2 yakıt tankı',2660],['Bombs','2 JDAM',1850],['Stores','4 hava-hava füzesi',490]],loadOn={Tanks:1,Bombs:1,Stores:1};let onLoad=()=>{};
$('#loadBtns').innerHTML=LOAD.map(l=>`<button type="button" aria-pressed="true">${l[1]}</button>`).join('');
function showLoad(){const kg=11920+LOAD.reduce((a,l)=>a+(loadOn[l[0]]?l[2]:0),0),tw=131000/(kg*9.81);$('#loadKg').textContent=kg.toLocaleString('tr-TR')+' kg';$('#loadTw').textContent=tw.toFixed(2).replace('.',',');$('#loadBar').style.transform=`scaleX(${tw/1.3})`;$('#loadTip').textContent=tw>=1?'İtki ağırlıktan büyük: dikey tırmanırken bile hızlanabilir.':tw>.85?'Dengeli yük: çevik ama dikey tırmanışta hız kaybeder.':'Ağır yük: menzil ve vuruş gücü var, çeviklik azaldı.'}
[...$('#loadBtns').children].forEach((b,i)=>b.onclick=()=>{const k=LOAD[i][0];loadOn[k]^=1;b.setAttribute('aria-pressed',!!loadOn[k]);onLoad(k,!!loadOn[k]);showLoad()});showLoad();
// ---------- görüş modları
const MODES=['Normal','Gece görüşü','Termal'];let mode=+(Q.get('m')||0);
const setMode=i=>{mode=i%3;$('#mode span').textContent=MODES[mode];document.body.dataset.mode=mode};$('#mode').onclick=()=>setMode(mode+1);setMode(mode);

const PAN=[['#card',2,3],['#arms',8.45,9.85],['#crew',10.15,11.85],['#load2',10.15,11.85],['#eng',12.1,14.95],['#specs',15.45,17],['#filo',F0+.06,F1-.06],['#turn',F1+.12,99]].map(([s,a,b])=>({el:$(s),a,b}));

async function boot(){
  const ren=new THREE.WebGLRenderer({canvas:$('#c'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:dbg!==null});
  ren.toneMapping=THREE.NoToneMapping; // ton eşleme son geçişte, hepsi tek seferde
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
  const bar=f=>$('#bar').style.transform=`scaleX(${f})`,tick=()=>new Promise(r=>setTimeout(r,0));
  await loadJet(low,f=>bar(f*.6));
  // yansıma haritası: uzun yumuşak ışık panelleri
  const env=new THREE.Scene();env.background=new THREE.Color('#0b0d11');
  const pan=(w,h,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)};
  pan(16,3,0,11,.01,'#fff1da',7);pan(3,16,-11,5,3,'#ffd9a6',4);pan(18,2.2,3,3,13,'#bcd0ff',2.6);pan(18,2.2,-3,4,-13,'#ffcf98',3.2);pan(30,30,0,-12,.01,'#2a2622',1);
  const envT=new THREE.PMREMGenerator(ren).fromScene(env,.03).texture;
  const A={};
  // sahneler gerektikçe kurulur: açılışta stüdyo ve pist, kalanlar giriş animasyonundan sonra arka planda
  const BUILD={studio,runway,strike,hangar,filo},need=k=>{if(!A[k]){const s=A[k]=BUILD[k](low);s.scene.environment=envT;reg(s.scene)}return A[k]};
  // r160'ta ortam şiddeti sahnede değil malzemede
  const envI={studio:.55,runway:.16,strike:.25,hangar:.5,flight:.5,filo:.6},mats=new Set();
  const reg=S=>S.traverse(o=>o.material&&[].concat(o.material).forEach(m=>{if(m.isMeshStandardMaterial){m.userData.e??=m.envMapIntensity;mats.add(m)}}));
  need('studio');bar(.75);await tick();need('runway');bar(.9);await tick();if(dbg!==null||Q.has('bench')){need('strike');need('hangar');if(dbg>=F0&&dbg<F1)await need('filo').load}

  const gl=ren.getContext(),inf=gl.getExtension('WEBGL_debug_renderer_info'),weak=/Intel|UHD|Iris|Vega/i.test(inf?gl.getParameter(inf.UNMASKED_RENDERER_WEBGL):''); // dahili ekran kartı
  const comp=new EffectComposer(ren,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:low||weak?2:4}));
  const rp=new RenderPass(A.studio.scene,A.studio.camera),bloom=new UnrealBloomPass(new THREE.Vector2(4,4),.42,.62,.9),bs=bloom.setSize.bind(bloom);bloom.setSize=(w,h)=>{const z=low||weak?.6:.85;bs(Math.round(w*z),Math.round(h*z))}; // parlama yumuşak olduğu için düşük çözünürlük yeter
  
    const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},uT:{value:0},uFade:{value:0},uFlash:{value:0},uPx:{value:new THREE.Vector2()},uMode:{value:0},uVin:{value:.75}},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform sampler2D tDiffuse;
      vec3 aces(vec3 c){c*=1.12/.6;c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081;c=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);c=clamp(c,0.,1.);return mix(pow(c,vec3(.41666))*1.055-.055,c*12.92,vec3(lessThanEqual(c,vec3(.0031308))));}
      vec3 T(vec2 q){return aces(texture2D(tDiffuse,q).rgb);}
      uniform float uT,uFade,uFlash,uMode,uVin;uniform vec2 uPx;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}
      void main(){vec2 d=v-.5;vec3 c=vec3(0.);
      c=T(v);vec3 a=T(v+vec2(uPx.x,0.)),b=T(v-vec2(uPx.x,0.)),e=T(v+vec2(0.,uPx.y)),f=T(v-vec2(0.,uPx.y));
      vec3 lo=min(c,min(min(a,b),min(e,f))),hi=max(c,max(max(a,b),max(e,f)));c=clamp(c+(c*4.-a-b-e-f)*.30,lo*.92,hi*1.06); // kenar taşırmadan keskinleştir
      c*=1.-smoothstep(.25,1.05,dot(d,d)*2.2)*uVin;c+=(h(v*700.)-.5)*.014;
      if(uMode>.5){float l=dot(c,vec3(.3,.59,.11));vec2 q=d*vec2(1.,.62);
       if(uMode>2.5){l=pow(clamp(l*1.15,0.,1.),.8);l+=(h(v*500.)-.5)*.05;l*=.97+.03*sin(v.y*700.);c=vec3(l);}
       else if(uMode<1.5){l=pow(clamp(l*1.5,0.,1.),.62);l+=(h(v*500.)-.5)*.13;l*=.93+.07*sin(v.y*900.);c=mix(vec3(0.,.05,.02),vec3(.42,1.,.50),l)*(1.-smoothstep(.36,.60,length(q)));}
       else{l=pow(clamp(l*1.25,0.,1.),.72);c=mix(vec3(.02,.0,.10),vec3(.42,.0,.55),smoothstep(0.,.30,l));c=mix(c,vec3(.95,.25,.12),smoothstep(.25,.55,l));c=mix(c,vec3(1.,.78,.12),smoothstep(.5,.78,l));c=mix(c,vec3(1.,1.,.92),smoothstep(.78,1.,l));}}
      c=mix(c,vec3(1.,.86,.62),uFlash);gl_FragColor=vec4(c*(1.-uFade),1.);}`});
  comp.addPass(rp);comp.addPass(bloom);grade.material.toneMapped=false;comp.addPass(grade);
  let W=1,H=1,pr=Math.min(devicePixelRatio,2);const floor=Math.min(pr,1)*.85;
  const size=()=>{W=innerWidth;H=low?measure('lvh'):innerHeight;ren.setPixelRatio(pr);ren.setSize(W,H,false);comp.setPixelRatio(pr);comp.setSize(W,H);grade.uniforms.uPx.value.set(1/(W*pr),1/(H*pr))};size();addEventListener('resize',()=>{if(low&&innerWidth===W)return;const q=scrollY/VH;unit();size();if(low)scrollTo({top:q*VH,behavior:'instant'})});

  let p=dbg??scrollY/VH,last=performance.now(),t0=last,cur='',introT=dbg!==null||p>.3||calm?9:-.3,acc=0,n=0,slow=0,ci=-1,ci0='',frames=0;
  if(Q.has('intro'))introT=+Q.get('intro');
  const pick=p=>p<.85?'studio':p<4.55?'runway':p<9.95?'strike':p<12?'hangar':p>=F0&&p<F1?'filo':'studio';
  const dip=(c,a=.22,b=.28)=>p<c?smooth(seg(p,c-a,c)):1-smooth(seg(p,c,c+b));
  // Isıtma: gölgelendiriciler asıl çizim hedefiyle derlenir, dokular kaydırma başlamadan teker teker yüklenir
  const texs=S=>{const s=new Set();S.traverse(o=>o.material&&[].concat(o.material).forEach(m=>{for(const q of['map','bumpMap'])if(m[q]?.image)s.add(m[q])}));return s},hot=new Set(),tiny=new THREE.WebGLRenderTarget(48,32,{type:THREE.HalfFloatType,samples:low||weak?2:4}),STOPS={studio:[13.1],runway:[1,2.5,3.2,4.2],strike:[4.7,5.6,6.6,7.9,9],hangar:[10.5],filo:[...Array.from({length:32},(_,i)=>F0+FN*(i+.3)/4),F0+FN*(5+2.52/4),F0+FN*(3.25/4),F0+FN*(2+2.65/4)]},yerel=p=>{const x=clamp((p-F0)/FN,0,7.9999),i=Math.floor(x);return[i,x-i]},ciz=(s,p,t,asp)=>s.kare?(s.ready?s.kare(...yerel(p),t,asp):0):s.update(p,t,asp)||0;
  const warm=async(k,pause)=>{const s=need(k);if(s.load)await s.load;await pause();if(s.prep)for(let i=0;i<8;i++){s.prep(i);await pause()}ren.setRenderTarget(comp.renderTarget1);const j=ren.compileAsync(s.scene,s.camera);ren.setRenderTarget(null);await Promise.race([j.catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);for(const x of texs(s.scene))if(!hot.has(x)){hot.add(x);ren.initTexture(x);await pause()}
    for(const q of STOPS[k]){if(cur!==k||dbg!==null||!document.body.classList.contains('ready')){ciz(s,q,0,1.8);s.camera.updateMatrixWorld();ren.setRenderTarget(tiny);ren.render(s.scene,s.camera);ren.setRenderTarget(null)}await pause()}};
  if(dbg===null&&!Q.has('fly'))await Promise.race([(async()=>{await warm('studio',tick);await warm('runway',tick)})().catch(console.warn),new Promise(r=>setTimeout(r,4000))]);bar(1);
  const idle=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(()=>r(),{timeout:400}):setTimeout(r,60));
  if(dbg===null)setTimeout(async()=>{for(const k of['strike','hangar','filo'])await warm(k,idle);tiny.dispose()},2600);

  const done=()=>{if(dbg===null||++frames<=3)return false;const c=$('#c'),i=new Image();i.src=c.toDataURL('image/jpeg',.95);i.style.cssText='position:fixed;inset:0;width:100vw;height:100vh';$('#load').remove();c.replaceWith(i);return true};
  // her sahne kendi çözünürlüğünü bulur: yavaşsa kademeli düşer, hızlıysa tam netlikte kalır
  const top=pr,PR={};const setPr=v=>{if(Math.abs(v-pr)>.01){pr=v;size()}},tune=dt=>{if(dt>.09||document.hidden)return;acc+=dt;if(++n===20){const ms=acc/n*1000;if(ms>20.5&&pr>floor){if(++slow>1||ms>28){PR[cur]=Math.max(floor,pr*(ms>28?.78:.88));setPr(PR[cur]);slow=0}}else slow=0;acc=n=0}},swap=k=>{if(PR[cur]&&!PR[k])PR[k]=Math.min(top,PR[cur]*1.15);cur=k;acc=n=slow=0;setPr(PR[k]??top)};
  onLoad=(k,on)=>A.hangar.setLoad(k,on);
  // ---------- uçuş modu
  const hud=$('#hud'),hg=hud.getContext('2d'),keysOn={};let fly=false,FL=null,black=0;
  const ctl=()=>{const s=FL.st,k=(a,b)=>(keysOn[a]?1:0)-(keysOn[b]?1:0),x=k('ArrowRight','ArrowLeft')+k('KeyD','KeyA'),y=k('ArrowUp','ArrowDown')+k('KeyW','KeyS');if(x||y||ctl.key){s.ix=clamp(x,-1,1);s.iy=clamp(y,-1,1);ctl.key=!!(x||y)}s.ab=!!(keysOn.ShiftLeft||keysOn.ShiftRight||keysOn.Space||ctl.ab)};
  let UK=(()=>{try{return localStorage.getItem('ucak')||'F16'}catch{return'F16'}})();const bkey=()=>UK==='F16'?'f16-en-iyi':'en-iyi-'+UK,best=()=>{try{return+localStorage.getItem(bkey())||0}catch{return 0}},say=s=>s.toFixed(1).replace('.',',')+' sn';
  const brief=(title,text,btn)=>{$('#flyMsg h2').textContent=title;$('#flyMsg .say').textContent=text;$('#flyGo').textContent=btn;$('#flyBest').textContent=best()?'En iyi skorun: '+say(best()):'';$('#flyMsg').hidden=false};
  const AD=['F-16',...FILO.map(a=>a.t.replace('BAYRAKTAR ',''))],KD=['F16',...SIRA];$('#flyPick').innerHTML=AD.map(a=>`<button type="button">${a}</button>`).join('');
  const sec=async k=>{UK=k;try{localStorage.setItem('ucak',k)}catch{}press($('#flyPick'),KD.indexOf(k));if(k==='F16')FL.ucak('F16');else{const s=need('filo');$('#flyGo').disabled=true;await s.load;FL.ucak(k,s.ucak(k));reg(FL.scene);mats.forEach(m=>m.envMapIntensity=m.userData.e*envI.flight);$('#flyGo').disabled=false}document.body.classList.toggle('noab',!FL.tip().ab);$('#flyBest').textContent=best()?'En iyi skorun: '+say(best()):'';FL.reset();FL.st.mode='hazir'};
  [...$('#flyPick').children].forEach((b,i)=>b.onclick=()=>{sec(KD[i]);b.blur()});
  const enter=k=>{if(typeof k!=='string')k=UK;if(!FL){FL=flight(low,envT);FL.scene.environment=envT;A.flight=FL;reg(FL.scene);FL.cockpit.load.then(()=>{reg(FL.scene);const G=FL.cockpit.G;G.position.copy(FL.camera.position);G.visible=true;ren.setRenderTarget(tiny);ren.render(FL.scene,FL.camera);ren.setRenderTarget(null);G.visible=false});
      FL.onEnd=ok=>setTimeout(()=>{if(!fly)return;const s=FL.st,miss=FL.n-s.hit,tot=s.time+miss*5;if(ok){const b=best(),rec=!b||tot<b;if(rec)try{localStorage.setItem(bkey(),tot)}catch{}brief(rec?'Yeni rekor!':'Parkur bitti',`${s.hit}/${FL.n} kapı, skor ${say(tot)}`+(miss?` (kaçan her kapı +5 sn).`:'.'),'Tekrar uç')}else brief('Uçağı kaybettin',`${s.hit} kapı geçtin. Vadide alçal ama yere yaklaşınca burnu kaldır.`,'Tekrar dene')},ok?700:1400)}
    fly=true;document.body.classList.add('flying');FL.st.mode='hazir';FL.reset();FL.st.mode='hazir';brief('Vadi parkuru',`Uçağını seç. ${FL.n} kapıdan geç, yere çarpma, en kısa sürede bitir.`,'Kalkış');sec(k);$('#flyGo').focus()};
  const leave=()=>{A.filo?.yenile?.();fly=false;black=0;document.body.classList.remove('flying','dead');$('#flyMsg').hidden=true;last=performance.now()};
  $$('.goFly').forEach(b=>b.onclick=()=>enter());$('#flyThis').onclick=()=>enter(SIRA[fi]);$('#flyExit').onclick=leave;$('#flyGo').onclick=()=>{FL.reset();$('#flyMsg').hidden=true;$('#flyGo').blur()};$('#flyView').onclick=e=>{FL.toggleView();e.currentTarget.blur()};
  addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat)setMode(mode+1);if(!fly)return;if(e.code==='Escape')return leave();if(e.code==='KeyC'&&!e.repeat)FL.toggleView();keysOn[e.code]=true;if($('#flyMsg').hidden&&/Arrow|Space/.test(e.code))e.preventDefault()});
  addEventListener('keyup',e=>keysOn[e.code]=false);addEventListener('blur',()=>{for(const k in keysOn)keysOn[k]=false});
  let t0x=0,t0y=0;const pad=$('#fly');
  pad.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('button')){t0x=e.clientX;t0y=e.clientY}});
  pad.addEventListener('pointermove',e=>{if(!FL||ctl.key||e.target.closest('#flyAb'))return;const r=Math.min(W,H),s=FL.st,cv=x=>Math.sign(x)*Math.pow(Math.min(1,Math.abs(x)),1.35);if(e.pointerType==='mouse'){s.ix=cv((e.clientX-W/2)/(r*.48));s.iy=cv(-(e.clientY-H/2)/(r*.44))}else{s.ix=cv((e.clientX-t0x)/(r*.28));s.iy=cv(-(e.clientY-t0y)/(r*.28))}});
  pad.addEventListener('pointerup',e=>{if(FL&&e.pointerType!=='mouse'&&!e.target.closest('#flyAb'))FL.st.ix=FL.st.iy=0});
  pad.addEventListener('wheel',e=>{FL.st.thr=clamp(FL.st.thr-e.deltaY*.0006);e.preventDefault()},{passive:false});
  const ab=$('#flyAb');ab.onpointerdown=e=>{ctl.ab=true;ab.setPointerCapture(e.pointerId)};ab.onpointerup=ab.onpointercancel=()=>ctl.ab=false;
  const sizeHud=()=>{const d=Math.min(devicePixelRatio,2);if(hud.width!==W*d|0||hud.height!==H*d|0){hud.width=W*d|0;hud.height=H*d|0}hg.setTransform(d,0,0,d,0,0)};
  const flyFrame=(dt,t)=>{
    const s=FL.st,asp=W/H;if(cur!=='flight'){swap('flight');mats.forEach(m=>m.envMapIntensity=m.userData.e*envI.flight);rp.scene=FL.scene;rp.camera=FL.camera}
    ctl();FL.update(dt,t,asp);FL.camera.aspect=asp;FL.camera.updateProjectionMatrix();FL.camera.updateMatrixWorld();glowUniforms.uH.value=H*pr*.5/Math.tan(FL.camera.fov*Math.PI/360);
    const u=grade.uniforms;u.uT.value=t%10;u.uFlash.value=0;black=s.mode==='carpti'?Math.min(1,black+dt/.09):Math.max(0,black-dt/.6);u.uFade.value=black;document.body.classList.toggle('dead',s.mode==='carpti');u.uMode.value=mode;bloom.strength=.28;comp.render();
    sizeHud();drawHud(hg,W,H,FL,mode>0);$('#flyNum').textContent=s.mode==='sayim'?Math.ceil(s.count):'';$('#flyStat').textContent=`${s.hit}/${FL.n} kapı · ${say(s.time)}`;
  };

  const frame=()=>{
    const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;const t=dbg!==null?+(Q.get('t')||3):(now-t0)/1000;
    if(fly){flyFrame(dbg!==null?.016:dt,t);if(done())return;tune(dt);return requestAnimationFrame(frame)}
    const goal=dbg??clamp(scrollY/VH,0,END);p+=(goal-p)*(calm?1:1-Math.exp(-dt*5.5));if(Math.abs(goal-p)<.0004)p=goal;
    if(introT<9&&!Q.has('intro'))introT+=dt/2.3;
    const asp=W/H,k=pick(p),s=need(k),hero=p<.85;
    if(k!==cur){swap(k);mats.forEach(m=>m.envMapIntensity=m.userData.e*envI[k]);rp.scene=s.scene;rp.camera=s.camera}
    let flash=0;
    if(hero){s.intro(clamp(introT),asp);s.jet.show(introT<1)}else{if(s.jet)s.jet.show(true);s.camera.userData.pr=pr;flash=ciz(s,p,t,asp)}
    s.camera.aspect=asp;s.camera.updateProjectionMatrix();s.camera.updateMatrixWorld();glowUniforms.uH.value=H*pr*.5/Math.tan(s.camera.fov*Math.PI/360);
    const u=grade.uniforms;u.uT.value=t%10;u.uFlash.value=flash*.85;u.uMode.value=k==='filo'&&s.mode&&!mode?s.mode:mode;
    u.uFade.value=Math.max(k==='filo'?s.ready?s.fade:1:0,dip(F0,.25,.01),dip(F1,.01,.2),dip(.85,.35,.35),dip(4.55),dip(9.95),dip(12,.2,.2),dip(15,.2,.2));
    u.uVin.value=k==='filo'?.4:.75;bloom.strength=k==='hangar'?.1:k==='filo'?(fi===6||fi===0?.36:.16):hero?.25:.36;
    comp.render();
    // arayüz
    const ti=hero&&introT>1?1-smooth(seg(p,.15,.6)):0,h=$('#hero');h.style.opacity=ti;h.style.visibility=ti>0?'visible':'hidden';h.classList.toggle('in',introT>1.05);
    for(const q of PAN){const o=win(p,q.a,q.b,.22);q.el.style.opacity=o;q.el.style.visibility=o>.01?'visible':'hidden';q.el.style.setProperty('--y',(1-o)*(p<(q.a+q.b)/2?26:-26)+'px')}
    if(k==='filo'){setFilo(yerel(p)[0]);$('#filoHud').textContent=s.ready?s.hud:'Uçaklar yükleniyor';$('#filoSah').textContent=s.ready?s.sah:'';$('#filoHud').classList.toggle('bekle',!s.ready)}$('#hedef').style.opacity=k==='filo'&&s.ready?s.kilit||0:0;$('#hedef').classList.toggle('on',(s.kilit||0)>.95);
    setEng(p<12.75?0:p<13.45?1:p<14.2?2:3);
    const so=win(p,12.35,14.9,.2);$('#spots').style.opacity=so;$('#spots').style.visibility=so>.01?'visible':'hidden';
    if(so>.01)$$('.spot').forEach((b,i)=>{const[x,y]=A.studio.project(i,W,H);b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle('off',!A.studio.facing(i))});
    let c=0;CH.forEach((a,i)=>{if(p>=a[0])c=i});
    const nk=c+'/'+(k==='filo'?fi:'');if(nk!==ci0){ci0=nk;ci=c;[...$('#nav').children].forEach((b,i)=>b.setAttribute('aria-current',i===c));$('#next').textContent=k==='filo'&&fi<7?FILO[fi+1].t:c===0?'Aşağı kaydır':c<CH.length-1?CH[c+1][1]:'Başa dön'}
    $('#foot').style.opacity=introT>1.3||p>.5?1:0;
    if(Q.has('bench')){const b=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);const a=performance.now();for(let i=0;i<30;i++){ciz(s,p,t+i/60,asp);comp.render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b)}window.BENCH=['p='+p,((performance.now()-a)/30).toFixed(1)+'ms',ren.info.render.calls,W+'x'+H+'@'+pr,gl.getParameter(gl.RENDERER)];return}
    if(done())return;tune(dt);
    requestAnimationFrame(frame);
  };
  $('#foot').onclick=()=>cur==='filo'&&fi<7?goFilo(fi+1):go(ci<CH.length-1?CH[ci+1][2]:0);
  document.body.classList.add('ready');last=performance.now();
  if(Q.has('fly')){enter();window.FL=FL;if(+Q.get('fly')>0){FL.debug(+Q.get('fly'));if(Q.has('v')){FL.toggleView();FL.cockpit.load.then(()=>{frames=0;frame()})}$('#flyMsg').hidden=true;if(Q.has('v'))return}}
  frame();
}
boot().catch(e=>{console.error(e);$('#load').innerHTML='<p>3D sahne açılamadı. Siteyi <b>BASLAT.bat</b> ile açtığından ve tarayıcında WebGL’in açık olduğundan emin ol.</p>'});
