// Sesler: motor, rüzgâr, top, füze ve patlama gürültüden üretilir (dosya yok). Telsiz konuşmaları kayıttır, telsiz süzgecinden geçer.
import {clamp} from '../util.js';
export function sesler(){
  let A=null,ana,yag,muz,B={},mot,ruz,ab,tel,dinle=null,sus=false,kon=null;const ham={};
  const uret=(sn,f)=>{const n=A.sampleRate*sn|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);f(d,n,A.sampleRate);return b};
  // tek kutuplu süzgeçler: kahverengi/pembe gürültü ve bant geçişi
  const suz=(k)=>{let y=0;return x=>y+=(x-y)*k},R=()=>Math.random()*2-1;
  const norm=(d,k)=>{let m=0;for(const x of d)m=Math.max(m,Math.abs(x));for(let i=0;i<d.length;i++)d[i]*=k/m};
  const dongu=(d,n)=>{const f=n*.12|0;for(let i=0;i<f;i++){const k=i/f;d[i]=d[i]*Math.sqrt(k)+d[n-f+i]*Math.sqrt(1-k)}return n-f};
  function kur(){A=new(window.AudioContext||window.webkitAudioContext)();ana=A.createGain();const ko=A.createDynamicsCompressor();ko.threshold.value=-16;ko.ratio.value=5;ana.connect(ko).connect(A.destination);ana.gain.value=.8;
    const lp=(d,sr,hz)=>{const k=1-Math.exp(-6.283*hz/sr),a=suz(k),b=suz(k);for(let i=0;i<d.length;i++)d[i]=b(a(d[i]))};
    B.jet=uret(4,(d,n,sr)=>{const a=suz(.012),b=suz(.05),c=suz(.22);let w=0;for(let i=0;i<n;i++){const x=R(),l=a(x)*6,m=(b(x)-l*.1)*1.5,h=(x-c(x))*.07;w=w*.9995+R()*.0005;d[i]=l*(1+.3*Math.sin(i/sr*6.283*31+w*300))+m+h}norm(d,.8)});
    B.tiz=uret(3,(d,n,sr)=>{let y1=0,y2=0;for(const f of[2350,3120]){y1=y2=0;const r=.9975,c=2*r*Math.cos(6.283*f/sr);for(let i=0;i<n;i++){const y=R()*.02+c*y1-r*r*y2;y2=y1;y1=y;d[i]+=y}}norm(d,.5)});
    B.ab=uret(3,(d,n,sr)=>{const a=suz(.02),b=suz(.09);let e=1;for(let i=0;i<n;i++){if(i%180===0)e=.45+Math.random()*1.1;const x=R();d[i]=(a(x)*5+b(x)*1.4)*(.6+.4*e)}norm(d,.9)});
    B.ruz=uret(4,(d,n,sr)=>{const a=suz(.09),b=suz(.5);for(let i=0;i<n;i++){const x=R(),l=a(x);d[i]=(b(x)-l)*(.75+.25*Math.sin(i/n*6.283*3))}norm(d,.6)});
    B.perv=uret(2,(d,n,sr)=>{const a=suz(.06);for(let i=0;i<n;i++){const f=(i/sr*92)%1,p=Math.exp(-f*5)*Math.sin(f*18);d[i]=p*.8+a(R())*1.2*(.6+.4*p)}norm(d,.8)});
    B.top=uret(.32,(d,n,sr)=>{const a=suz(.35),b=suz(.05);for(let i=0;i<n;i++){const t=i/sr,x=R();d[i]=a(x)*Math.exp(-t*38)*1.4+b(x)*5*Math.exp(-t*16)+Math.sin(6.283*(95-160*t)*t)*Math.exp(-t*22)*.9}norm(d,.9)});
    B.fuze=uret(2.2,(d,n,sr)=>{const a=suz(.16),b=suz(.02);for(let i=0;i<n;i++){const t=i/sr,x=R();d[i]=(a(x)*1.6+b(x)*4)*Math.min(1,t*30)*Math.exp(-t*1.7)+ (t<.05?R()*.6:0)}norm(d,.9)});
    const pat=(sn,k)=>uret(sn,(d,n,sr)=>{const a=suz(.02*k),b=suz(.12*k),c=suz(.004);let kr=0;for(let i=0;i<n;i++){const t=i/sr,x=R();if(Math.random()<.0016*Math.exp(-t*1.2))kr=1;kr*=.996;d[i]=a(x)*7*Math.exp(-t*2.1)+b(x)*2.4*Math.exp(-t*7)+c(x)*16*Math.exp(-t*1.1)+R()*kr*.16*Math.exp(-t)+Math.sin(6.283*(62-22*Math.min(t,1))*t)*Math.exp(-t*4)*1.1;d[i]=Math.tanh(d[i]*1.5)}norm(d,.95)});B.pat=[pat(3,1),pat(3.4,.7),pat(2.6,1.4)];
    B.gok=uret(4.5,(d,n,sr)=>{const a=suz(.012),b=suz(.05);let g=0;for(let i=0;i<n;i++){const t=i/sr,x=R();if(Math.random()<.00022)g=.5+Math.random();g*=.99992;d[i]=a(x)*9*(Math.exp(-t*.9)*(.5+g))+b(x)*2.5*Math.exp(-t*4)}norm(d,.95)});
    B.bum=uret(1.8,(d,n,sr)=>{const a=suz(.02);for(let i=0;i<n;i++){const t=i/sr,x=a(R())*8;d[i]=Math.tanh((x*2+Math.sin(6.283*46*t)*2)*(Math.exp(-t*13)+(t>.13?.8*Math.exp(-(t-.13)*10):0)))+x*.25*Math.exp(-t*2)}norm(d,.95)});
    B.teker=uret(.7,(d,n,sr)=>{const a=suz(.3),b=suz(.08);for(let i=0;i<n;i++){const t=i/sr,x=R();d[i]=(a(x)-b(x))*Math.exp(-t*7)*(1+.7*Math.sin(6.283*780*t))+b(x)*2*Math.exp(-t*14)}norm(d,.7)});
    B.takim=uret(1.6,(d,n,sr)=>{const a=suz(.15);for(let i=0;i<n;i++){const t=i/sr;d[i]=a(R())*(.35*Math.min(1,t*8)*(t<1.4?1:0)+1.6*Math.exp(-Math.abs(t-1.42)*70))+Math.sin(6.283*210*t)*.05*(t<1.4?1:0)}norm(d,.6)});
    B.vurus=uret(.4,(d,n,sr)=>{const a=suz(.25);for(let i=0;i<n;i++){const t=i/sr;d[i]=a(R())*Math.exp(-t*24)*1.5+(Math.sin(6.283*523*t)+.6*Math.sin(6.283*1187*t))*Math.exp(-t*19)*.16}norm(d,.8)});
    B.birak=uret(.35,(d,n,sr)=>{const a=suz(.12);for(let i=0;i<n;i++){const t=i/sr;d[i]=a(R())*(Math.exp(-t*60)+.6*Math.exp(-Math.abs(t-.07)*70))}norm(d,.6)});
    B.flare=uret(.9,(d,n,sr)=>{const a=suz(.4),b=suz(.05);for(let i=0;i<n;i++){const t=i/sr,x=R();d[i]=b(x)*5*Math.exp(-t*26)+(x-a(x))*.5*Math.exp(-t*4)}norm(d,.7)});
    const bip=(f,sn,s2)=>uret(sn,(d,n,sr)=>{for(let i=0;i<n;i++){const t=i/sr,e=Math.min(1,t*300,(sn-t)*300)*(t<s2?1:0);d[i]=(Math.sin(6.283*f*t)+.25*Math.sin(6.283*f*3*t))*e*.3}});B.kilit=bip(880,.09,.08);B.kilitli=bip(1180,.14,.13);B.uyari=bip(1450,.1,.06);B.kapi=bip(660,.22,.2);
    const don=(b,g)=>{const s=A.createBufferSource();s.buffer=b;s.loop=true;const n=dongu(b.getChannelData(0),b.length);s.loopEnd=n/A.sampleRate;const k=A.createGain();k.gain.value=0;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=g;s.connect(f).connect(k).connect(ana);s.start();return{s,k,f}};
    mot=don(B.jet,1400);mot.tiz=don(B.tiz,6000);mot.perv=don(B.perv,1800);ab=don(B.ab,1500);ruz=don(B.ruz,3000);yag=don(B.ruz,5200);yag.s.playbackRate.value=1.5;
    // telsiz: dar bant + hafif bozulma
    tel=A.createGain();const h=A.createBiquadFilter(),l=A.createBiquadFilter(),w=A.createWaveShaper(),c=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;c[i]=Math.tanh(x*2.2)}w.curve=c;h.type='highpass';h.frequency.value=380;l.type='lowpass';l.frequency.value=3300;tel.gain.value=1.5;const tg=A.createGain();tg.gain.value=.9;tel.connect(h).connect(l).connect(w).connect(tg).connect(ana);
  }
  const cal=(ad,p,g=1)=>{if(!A||sus||A.state!=='running')return;const L=B[{patlama:'pat',top2:'top'}[ad]||ad],b=Array.isArray(L)?L[Math.random()*L.length|0]:L;if(!b)return;let v=g,hz=20000,gec=0,x=0;
    if(p&&dinle){const d=p.distanceTo(dinle.position);v*=1/(1+Math.pow(d/(/patlama|gok/.test(ad)?320:150),1.35));hz=clamp(20000*Math.exp(-d/700),420,20000);gec=Math.min(d/1000,1.6);const e=dinle.matrixWorld.elements;x=clamp(((p.x-e[12])*e[0]+(p.y-e[13])*e[1]+(p.z-e[14])*e[2])/Math.max(d,1),-1,1)*.7}
    if(v<.015)return;const s=A.createBufferSource(),k=A.createGain(),f=A.createBiquadFilter(),pn=A.createStereoPanner();s.buffer=b;s.playbackRate.value=/kilit|uyari|kapi/.test(ad)?1:.9+Math.random()*.2;k.gain.value=v*({top:.42,top2:.3,fuze:.7,patlama:1.15,kilit:.22,kilitli:.25,uyari:.3,kapi:.3}[ad]||.7);f.type='lowpass';f.frequency.value=hz;pn.pan.value=x;s.connect(f).connect(k).connect(pn).connect(ana);s.start(A.currentTime+gec)};
  const yukle=id=>ham[id]??=fetch('assets/ses/'+id+'.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
  return{cal,yukle,set dinleyici(c){dinle=c},ac(){if(!A)kur();A.resume?.()},get acik(){return!sus},sessiz(b){sus=b;if(ana)ana.gain.value=b?0:.8},dur(){if(A&&mot)for(const x of[mot,mot.tiz,mot.perv,ab,ruz,yag])x.k.gain.setTargetAtTime(0,A.currentTime,.12);try{kon?.stop()}catch{}kon=null},
    motor(u,perv,ic){if(!A||!mot)return;const t=A.currentTime,g=clamp(u.c.thr),h=clamp(u.spd/230,0,1.4),s=(x,v)=>x.setTargetAtTime(v,t,.12);
      s(mot.k.gain,perv?.05:.13+.13*g);s(mot.s.playbackRate,.7+.45*g);s(mot.f.frequency,(ic?500:900)+1500*g);s(mot.tiz.k.gain,perv?0:.018+.02*g);s(mot.tiz.s.playbackRate,.62+.4*g);s(mot.perv.k.gain,perv?.17+.1*g:0);s(mot.perv.s.playbackRate,.72+.45*g);
      s(ab.k.gain,u.c.ab&&!perv?.34:0);s(ruz.k.gain,.03+.12*h*h+Math.max(0,u.g-3)*.022);s(ruz.s.playbackRate,.6+.5*h)},
    yagmur(v){if(A&&yag)yag.k.gain.setTargetAtTime(v,A.currentTime,.4)},
    /** telsiz cümlesi: süreyi döndürür (kayıt yoksa 0) */
    async soyle(id){if(!A||sus)return 0;const h=await yukle(id);if(!h)return 0;let b=B['s_'+id];if(!b){try{b=B['s_'+id]=await A.decodeAudioData(h.slice(0))}catch{return 0}}try{kon?.stop()}catch{}kon=A.createBufferSource();kon.buffer=b;if(/^g_/.test(id))kon.playbackRate.value=.86;kon.connect(tel);kon.start();return b.duration/kon.playbackRate.value}};
}
