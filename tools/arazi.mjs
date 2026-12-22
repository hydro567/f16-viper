// Döşenebilir dağ haritası: yükselme + akarsu aşındırması (stream power) + yamaç kayması.
// Kullanım: node tools/arazi.mjs <klasör>, sonra py tools/arazi.py <klasör>
import {writeFileSync} from 'fs';
const out=process.argv[2];let s=20261;const R=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const GN=256,gx=new Float32Array(GN*GN),gy=new Float32Array(GN*GN);for(let i=0;i<GN*GN;i++){const a=R()*6.2832;gx[i]=Math.cos(a);gy[i]=Math.sin(a)}
const fd=t=>t*t*t*(t*(t*6-15)+10),md=(a,b)=>((a%b)+b)%b;
const pn=(x,y,P,o)=>{const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,g=(i,j,a,b)=>{const q=(md(j,P)*GN+md(i,P)+o*7919)%(GN*GN);return gx[q]*a+gy[q]*b},a=fd(u),b=fd(v),p=g(X,Y,u,v),q=g(X+1,Y,u-1,v),r=g(X,Y+1,u,v-1),t=g(X+1,Y+1,u-1,v-1);return 1.5*(p+(q-p)*a+(r-p)*b+(p-q-r+t)*a*b)};
const alan=(N,f)=>{const a=new Float64Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)a[j*N+i]=f(i/N,j/N);return a};
// yükselme hızı ve kayanın direnci
const yuk=N=>alan(N,(x,y)=>{const a=pn(x*3,y*3,3,1)+.5*pn(x*7,y*7,7,2);return Math.max(0,.62+.75*a)}),sert=N=>alan(N,(x,y)=>Math.exp(.75*pn(x*9,y*9,9,5)+.55*pn(x*31,y*31,31,6)));
function asindir(H,N,it,dt,K,dx){const M=N-1,U=yuk(N),S=sert(N),n=N*N,rc=new Int32Array(n),ds=new Float64Array(n),A=new Float64Array(n),say=new Int32Array(n+1),dn=new Int32Array(n),st=new Int32Array(n),D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  const taban=U.map(u=>u<.13?1:0);
  for(let k=0;k<it;k++){
    for(let i=0;i<n;i++)if(!taban[i])H[i]+=U[i]*dt;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;let b=i,m=0,dd=1;if(!taban[i])for(const[a,c]of D){const j=(y+c&M)*N+(x+a&M),l=a&&c?1.41421*dx:dx,g=(H[i]-H[j])/l*(.72+.56*R());if(g>m){m=g;b=j;dd=l}}rc[i]=b;ds[i]=dd}
    say.fill(0);for(let i=0;i<n;i++)say[rc[i]+1]++;for(let i=0;i<n;i++)say[i+1]+=say[i];const w=say.slice();for(let i=0;i<n;i++)dn[w[rc[i]]++]=i;
    let t=0;for(let i=0;i<n;i++)if(rc[i]===i){let q=t;st[t++]=i;while(q<t){const c=st[q++];for(let z=say[c];z<say[c+1];z++)if(dn[z]!==c)st[t++]=dn[z]}}
    A.fill(dx*dx);for(let z=t-1;z>=0;z--){const i=st[z];if(rc[i]!==i)A[rc[i]]+=A[i]}
    for(let z=0;z<t;z++){const i=st[z],r=rc[i];if(r===i)continue;const F=K*S[i]*Math.pow(A[i],.46)*dt/ds[i];let h=(H[i]+F*H[r])/(1+F);const mx=H[r]+ds[i]*2.2;H[i]=Math.min(h,mx)}
    // yamaç yayılması
    if(k%2===0){const c=.06,O=H.slice();for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x;H[i]+=c*(O[y*N+(x+1&M)]+O[y*N+(x-1&M)]+O[(y+1&M)*N+x]+O[(y-1&M)*N+x]-4*O[i])}}}
  return A}
const buyut=(H,N)=>{const n=N*2,o=new Float64Array(n*n),c=(a,b,e,d,t)=>b+.5*t*(e-a+t*(2*a-5*b+4*e-d+t*(3*(b-e)+d-a))),M=N-1;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=Math.floor(x/2),Y=Math.floor(y/2),u=x/2-X,v=y/2-Y,q=[];for(let j=-1;j<3;j++){const r=(Y+j&M)*N;q.push(c(H[r+(X-1&M)],H[r+X],H[r+(X+1&M)],H[r+(X+2&M)],u))}o[y*n+x]=c(...q,v)+(R()-.5)*.6}return o};
let N=256,H=alan(N,(x,y)=>4+3*pn(x*20,y*20,20,8)+R()*2);
asindir(H,N,260,2.2,.02,24);H=buyut(H,N);N=512;asindir(H,N,90,2,.02,12);H=buyut(H,N);N=1024;const A=asindir(H,N,28,1.6,.02,6);
let mx=0;for(const h of H)mx=Math.max(mx,h);console.log('tepe',mx|0,'m');
writeFileSync(out+'/h.f32',Buffer.from(new Float32Array(H).buffer));writeFileSync(out+'/f.f32',Buffer.from(new Float32Array(A).buffer));
