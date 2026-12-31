// Panel haritası: kaburga, dümen hattı, bakım kapağı ve perçin yerleri metre cinsinden üretilir.
// Dokuya çizginin kendisi değil çizgiye olan uzaklık yazılır; böylece yakından bakınca da çizgi keskin kalır.
import * as THREE from 'three';import {rng,lerp,clamp} from './util.js';
export const DC=.07,DP=.035; // R kanalı: çizgiye işaretli uzaklık (.5 = çizgi üstü), en çok 7 cm, G kanalı: perçine en çok 3,5 cm
// g.s kaburgalar, g.w yarı genişlik, g.u üst z, g.a alt z; k kanat ve yatay kuyruk [x, hücum, firar], f dikey yüzey [z, hücum, firar]
const T={
  KAAN:{zik:1,g:{s:[1.95,3.3,4.7,6.1,7.6,9.1,10.7,12.3,13.9,15.5,17.2,18.4],w:[[0,.1],[2,.56],[5.5,1],[10,1.55],[13,1.6],[18.4,1.3]],u:[[0,-.1],[2,.33],[5.5,.74],[10,.9],[16,.64],[18.4,.38]],a:[[0,-.2],[2,-.57],[5.5,-.94],[10,-1.05],[16,-.86],[18.4,-.62]],c:[2.4,6.6]},
    k:[{q:[[1.7,8,17],[2.2,8.5,16.95],[4.6,11.2,16.1],[7,13.9,15.2]],e:.24,n:7},{q:[[1.9,16.8,20],[4.5,19.5,20.9]],e:0,n:3}],f:[{q:[[.75,14.3,18.4],[3.2,16.9,18.9]],e:.3,n:4}]},
  HURJET:{g:{s:[1.5,2.3,3.2,4.2,5.2,6.2,7.2,8.2,9.2,10.2,11.2,12.1],w:[[0,.1],[1.6,.38],[5,.6],[8,.8],[12.4,.5]],u:[[0,-.15],[1.6,.14],[5,.44],[8,.6],[12.4,.5]],a:[[0,-.25],[1.6,-.56],[5,-.76],[8,-.84],[12.4,-.5]],c:[1.9,6.2]},
    k:[{q:[[.95,5.5,9.9],[1.1,5.6,9.9],[4.55,8.3,9.85]],e:.26,n:7},{q:[[.6,10.6,12.75],[2.35,12.2,13.4]],e:0,n:3}],f:[{q:[[.7,9,12.6],[3.1,11.7,13.3]],e:.3,n:4}]},
  HURKUS:{g:{s:[.95,1.8,2.6,3.5,4.4,5.3,6.2,7.1,8,8.9,9.8],w:[[.4,.27],[2.8,.48],[6.4,.46],[11,.06]],u:[[.4,.17],[2.8,.44],[6.4,.52],[11,.24]],a:[[.4,-.37],[2.8,-.76],[6.4,-.72],[9.6,-.14],[11,.04]],c:[2.1,6.4]},
    k:[{q:[[.55,3.75,5.95],[4.75,4.25,5.45]],e:.26,n:9},{q:[[.15,9.1,10.7],[2.1,9.65,10.6]],e:.36,n:4}],f:[{q:[[.5,8.3,11],[2.5,10.1,11.15]],e:.36,n:4}]},
  KIZILELMA:{zik:1,g:{s:[1.6,2.8,4,5.2,6.4,7.6,8.8,10,11.2,12.4,13.3],w:[[0,.1],[1.6,.6],[5,1.1],[10,1.1],[13.5,.8]],u:[[0,-.05],[1.6,.34],[5,.76],[10,.74],[13.5,.46]],a:[[0,-.15],[1.6,-.48],[5,-.75],[10,-.74],[13.5,-.4]]},
    k:[{q:[[1.3,6.5,13.1],[3,9,13],[5,11.9,12.95]],e:.2,n:6},{q:[[.95,3.55,5.4],[2.5,5.35,6.05]],e:0,n:2}],f:[{q:[[.55,10.1,13.5],[2.45,12.5,14.2]],e:.3,n:3}]},
  AKINCI:{g:{s:[.8,1.7,2.7,3.7,4.7,5.7,6.7,7.8,8.9,10,11],w:[[0,.1],[1,.6],[2.5,.74],[5.8,.7],[9.4,.32],[12,.08]],u:[[0,-.1],[1,.55],[2.5,1.02],[5.8,.72],[12,.32]],a:[[0,-.12],[1,-.65],[2.5,-.83],[5.8,-.8],[9.4,-.18],[12,.16]]},
    k:[{q:[[.85,4,5.7],[3,4.12,5.45],[9.7,4.5,5.1]],e:.25,n:13},{q:[[.35,10.12,11.62],[2.75,11.05,11.95]],e:.34,n:4}],f:[{q:[[.6,9.75,11.8],[2.95,11.05,12.05]],e:.36,n:4}],
    n:[{x:2.45,w:.32,s:[2.62,3.15,3.75,4.35,5]}]},
  TB2:{g:{s:[.6,1.15,1.75,2.35,2.95,3.5],w:[[0,.05],[.6,.31],[2.2,.46],[4,.17]],u:[[0,-.07],[.6,.18],[2.2,.39],[4,.2]],a:[[0,-.09],[.6,-.3],[2.2,-.39],[4,-.12]]},
    k:[{q:[[.6,2.15,3.13],[5.8,2.5,2.98]],e:.25,n:9}],f:[]},
  ANKA3:{zik:1,g:{s:[],w:[[0,.1],[7,.1]],u:[[0,0],[7,0]],a:[[0,0],[7,0]]},
    k:[{q:[[0,.1,7.4],[1.2,1,5.8],[2.45,2.05,4.25],[6,4.9,6.2]],e:.16,n:8}],f:[]},
  AKSUNGUR:{g:{s:[.8,1.7,2.6,3.5,4.5,5.5,6.5,7.5],w:[[0,.1],[1,.52],[2.8,.62],[6,.46],[8.5,.05]],u:[[0,-.16],[1,.56],[2.8,.93],[6,.6],[8.5,.4]],a:[[0,-.18],[1,-.62],[2.8,-.69],[6,-.46],[8.5,.26]]},
    k:[{q:[[.7,4.3,5.74],[2.6,4.35,5.7],[8,4.5,5.4],[11.7,4.65,5.2]],e:.22,n:15},{q:[[0,11.5,12.4],[2.6,11.5,12.4]],e:.36,n:3}],f:[{q:[[.8,10.7,12.3],[2.45,11.4,12.45]],e:.32,n:3}],
    n:[{x:2.75,w:.27,s:[2.97,3.5,4.1,4.9,6,7.2,8.6,10]}]}};
const ara=(K,s)=>{for(let i=1;i<K.length;i++)if(s<=K[i][0]||i===K.length-1){const a=K[i-1],b=K[i],t=clamp((s-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lerp(v,b[j+1],t))}};
/** uçağın çizgileri ve panelleri: {hat:[[harita, noktalar, perçinli mi]], pan:[[harita, köşeler, ton]]} */
export function duzen(ad){
  const c=T[ad],D1=/AKINCI|TB2|AKSUNGUR/.test(ad)?.2:.42,R=rng(ad.length*97+ad.charCodeAt(1)),hat=[],pan=[],z=c.zik;
  const es=(m,p)=>m==='ust'?p.map(([x,s])=>[-x,s]):null,
    cek=(m,p,r=1,e=1)=>{hat.push([m,p,r]);const q=e&&es(m,p);if(q)hat.push([m,q,r])},ton=(m,p,t,e=1)=>{pan.push([m,p,t]);const q=e&&es(m,p);if(q)pan.push([m,q,t])};
  // görünmez uçaklarda panel ağızları testere dişlidir
  const dis=(a,b,yon,h=.09)=>{if(!z)return[a,b];const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/1.3)),p=[a],q=Math.min(.13/L,.3/n);for(let i=0;i<n;i++){const o=(i+.5)/n;for(const[t,e]of[[o-q,0],[o,1],[o+q,0]])p.push([lerp(a[0],b[0],t)+yon[0]*h*e,lerp(a[1],b[1],t)+yon[1]*h*e])}p.push(b);return p};
  // yuvarlak köşeli kapak
  const yuv=q=>{const p=[];for(let i=0;i<4;i++){const a=q[(i+3)%4],b=q[i],d=q[(i+1)%4],u=[a,d].map(e=>{const L=Math.hypot(e[0]-b[0],e[1]-b[1]),k=Math.min(.05,L*.3)/L;return[lerp(b[0],e[0],k),lerp(b[1],e[1],k)]});for(let j=0;j<=4;j++){const t=j/4,o=(1-t)*(1-t),m=2*t*(1-t),n=t*t;p.push([o*u[0][0]+m*b[0]+n*u[1][0],o*u[0][1]+m*b[1]+n*u[1][1]])}}return[...p,p[0]]};
  // küçük yuvarlak kapak: yakıt ağzı, bağlantı yeri
  const daire=(m,x,y,r)=>cek(m,Array.from({length:15},(_,i)=>[x+Math.cos(i/14*6.2832)*r,y+Math.sin(i/14*6.2832)*r]),0);
  const kapak=(m,q)=>{cek(m,yuv(q),1);if(R()<.5)ton(m,q,(R()-.5)*.10)};
  const g=c.g,W=s=>ara(g.w,s)[0],U=s=>ara(g.u,s)[0],A=s=>ara(g.a,s)[0];
  // gövde
  g.s.forEach((s,i)=>{const w=W(s)+.05;cek('ust',dis([-w,s],[w,s],[0,1]),1,0);cek('yan',dis([s,A(s)-.1],[s,U(s)+.1],[1,0]),1);
    if(i===g.s.length-1)return;const s2=g.s[i+1],d=s2-s;
    for(const f of[.34,.68]){const zz=q=>lerp(A(q),U(q),f);if(!z||(i+(f>.5?1:0))%2)cek('yan',[[s,zz(s)],[s2,zz(s2)]])}
    cek('ust',[[W(s)*.42,s],[W(s2)*.42,s2]]);
    // satır satır bakım kapakları
    [[.04,.32],[.38,.65],[.72,.96]].forEach(([f0,f1])=>{const h=U(s)-A(s);ton('yan',[[s,lerp(A(s),U(s),f0-.04)],[s2,lerp(A(s2),U(s2),f0-.04)],[s2,lerp(A(s2),U(s2),f1+.03)],[s,lerp(A(s),U(s),f1+.03)]],(R()-.5)*.09);
      if(f0>.7&&!z)return;if(R()<.18)daire('yan',s+d*(.3+.4*R()),lerp(A(s),U(s),(f0+f1)/2),.045);if(R()<D1){const a=s+d*(.10+.25*R()),b=a+d*(.16+.36*R()),z0=q=>lerp(A(q),U(q),f0+.05),z1=q=>lerp(A(q),U(q),f0+.05+(f1-f0)*(.45+.3*((i*7+f0*10)%3)/3)),e=z?.06:0;if(h>.3)kapak('yan',[[a,z0(a)],[b-e,z0(b)],[b,z1(b)],[a+e,z1(a)]])}});
    const kok=g.c&&s2>g.c[0]&&s<g.c[1];ton('ust',[[0,s],[W(s)*.42,s],[W(s2)*.42,s2],[0,s2]],(R()-.5)*.08);ton('ust',[[W(s)*.42,s],[W(s),s],[W(s2),s2],[W(s2)*.42,s2]],(R()-.5)*.08);
    if(!kok&&R()<D1*1.2){const w=W(s)*.42,a=s+d*.18,b=s+d*(.5+.3*R());kapak('ust',[[.05,a],[w*.8,a],[w*.8,b],[.05,b]])}
    if(R()<D1*.7){const w=W(s),a=s+d*.2,b=s+d*.75;kapak('ust',[[w*.52,a],[w*.86,a+(z?.08:0)],[w*.86,b],[w*.52,b-(z?.08:0)]])}});
  for(const n of c.n||[]){n.s.forEach((s,i)=>{cek('ust',[[n.x-n.w-.02,s],[n.x+n.w+.02,s]]);const s2=n.s[i+1];if(!s2)return;ton('ust',[[n.x-n.w,s],[n.x+n.w,s],[n.x+n.w,s2],[n.x-n.w,s2]],(R()-.5)*.08);cek('ust',[[n.x,s],[n.x,s2]]);if(i%2===0)kapak('ust',[[n.x+.05,s+.08],[n.x+n.w*.7,s+.08],[n.x+n.w*.7,s2-.1],[n.x+.05,s2-.1]])})}
  // kanat, kuyruk
  const yuzey=(m,y,N)=>{const q=y.q,x0=q[0][0],x1=q[q.length-1][0],son=y.e?1-y.e:.9,P=(x,f)=>{const[l,t]=ara(q,x),s=lerp(l,t,f);return m==='ust'?[x,s]:[s,x]};
    const kol=q.map(a=>a[0]),sn=y.e?son-.035:son,dir=[.09,.33,sn<.72?(.33+sn)/2:.60,sn];for(const f of dir)if(!(z&&f===.33))cek(m,kol.map(x=>P(x,f)),f<sn);
    for(let i=0;i<=N;i++){const x=lerp(x0+.03,x1-.04,i/N);if(z&&i%2&&i<N)continue;cek(m,z?dis(P(x,.09),P(x,dir[3]),m==='ust'?[1,0]:[0,1],.05):[P(x,.09),P(x,dir[3])])}
    for(let i=0;i<N;i++){const a=lerp(x0+.03,x1-.04,i/N),b=lerp(x0+.03,x1-.04,(i+1)/N),w=b-a;cek(m,[P(b,0),P(b,.09)],0);
      for(let j=0;j<3;j++){const f0=dir[j],f1=dir[j+1];ton(m,[P(a,f0),P(b,f0),P(b,f1),P(a,f1)],(R()-.5)*.08);if(R()<.12)daire(m,...P((a+b)/2,(f0+f1)/2),.045);else if(R()<D1*.5)kapak(m,[P(a+w*.2,lerp(f0,f1,.2)),P(b-w*.25,lerp(f0,f1,.2)),P(b-w*.25,lerp(f0,f1,.68)),P(a+w*.2,lerp(f0,f1,.68))])}}};
  for(const y of c.k)yuzey('ust',y,y.n);for(const y of c.f)yuzey('yan',y,y.n);
  return{hat,pan};
}
/** çizgileri uzaklık dokusuna yazar. hat: [[atlas metresinde noktalar, perçinli mi]] */
export function hatDoku(hat,WM,HM,w){
  const k=w/WM,h=Math.round(HM*k),d=new Uint8Array(w*h*2).fill(255),D=new Float32Array(w*h).fill(DC),iv=1/k;
  const nokta=(x,y)=>{const r=DP*k,x0=Math.max(0,x*k-r|0),x1=Math.min(w-1,x*k+r|0),y0=Math.max(0,y*k-r|0),y1=Math.min(h-1,y*k+r|0);for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const v=Math.hypot((i+.5)*iv-x,(j+.5)*iv-y)/DP*255,o=(j*w+i)*2+1;if(v<d[o])d[o]=v}};
  const ad=Math.max(.06,5.5*iv),of=Math.max(.024,2.2*iv);
  for(const[p,riv]of hat)for(let n=1;n<p.length;n++){const[ax,ay]=p[n-1],[bx,by]=p[n],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);if(L<1e-4)continue;
    const x0=Math.max(0,(Math.min(ax,bx)-DC)*k|0),x1=Math.min(w-1,(Math.max(ax,bx)+DC)*k|0),y0=Math.max(0,(Math.min(ay,by)-DC)*k|0),y1=Math.min(h-1,(Math.max(ay,by)+DC)*k|0),ux=dx/L,uy=dy/L;
    for(let j=y0;j<=y1;j++){const Y=(j+.5)*iv-ay;let a=x0,b=x1;
      // eğik uzun çizgide yalnız şeridin içini gez
      if(Math.abs(uy)>.05){const c=ax+Y*ux/uy,g=DC/Math.abs(uy);a=Math.max(x0,(c-g)*k|0);b=Math.min(x1,(c+g)*k+1|0)}
      for(let i=a;i<=b;i++){const X=(i+.5)*iv-ax,t=X*ux+Y*uy,e=t<0?Math.hypot(X,Y):t>L?Math.hypot(X-dx,Y-dy):Math.abs(X*uy-Y*ux),o=j*w+i;if(e<D[o]){D[o]=e;d[o*2]=127.5+(X*uy-Y*ux<0?-1:1)*e/DC*127.4+.5}}}
    if(riv&&L>.12)for(let q=.05;q<L-.03;q+=ad)for(const s of L>.5?[1,-1]:[1])nokta(ax+ux*q-uy*of*s,ay+uy*q+ux*of*s)}
  const t=new THREE.DataTexture(d,w,h,THREE.RGFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.unpackAlignment=1;t.needsUpdate=true;return t;
}
export const bosHat=new THREE.DataTexture(new Uint8Array([255,255]),1,1,THREE.RGFormat);bosHat.unpackAlignment=1;bosHat.needsUpdate=true;
// yinelenen kir dokusu: R bulutsu leke, G uçuş yönünde akan iz, B geniş parlaklık farkı
let kir;export const kirDoku=()=>{if(kir)return kir;const n=256,d=new Uint8Array(n*n*4),R=rng(77),g=(a,b)=>{const t=Array.from({length:a*b},()=>R());return(x,y)=>{x*=a/n;y*=b/n;const i=x|0,j=y|0,u=x-i,v=y-j,f=u*u*(3-2*u),h=v*v*(3-2*v),q=(p,r)=>t[(r%b)*a+p%a];return lerp(lerp(q(i,j),q(i+1,j),f),lerp(q(i,j+1),q(i+1,j+1),f),h)}};
  const a=g(16,16),b=g(41,41),c=g(97,97),e=g(5,96),f=g(96,5),h=g(9,9);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const o=(y*n+x)*4;d[o]=255*(a(x,y)*.55+b(x,y)*.3+c(x,y)*.15);d[o+1]=255*(e(x,y)*.5+f(x,y)*.5);d[o+2]=255*(h(x,y)*.7+a(y,x)*.3);d[o+3]=255}
  kir=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);kir.wrapS=kir.wrapT=THREE.RepeatWrapping;kir.magFilter=THREE.LinearFilter;kir.minFilter=THREE.LinearMipmapLinearFilter;kir.generateMipmaps=true;kir.needsUpdate=true;return kir};
/** gövdenin en geniş yarı ölçüsü (kanat altındaki askıları gövdeden ayırmak için) */
export const yarim=k=>Math.max(...T[k].g.w.map(w=>w[1]))+.15;
