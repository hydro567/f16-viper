// Uçuş göstergesi: nişan, hedef kutuları, kilit, radar, füze uyarısı.
import * as THREE from 'three';
import {clamp} from '../util.js';
import {zemin} from './dunya.js';
const v=new THREE.Vector3(),v2=new THREE.Vector3(),MONO='"JetBrains Mono",ui-monospace,Consolas,monospace';
export function hudCiz(g,W,H,O){
  g.clearRect(0,0,W,H);const u=O.u,cam=O.cam,C='#9dffb4',S=O.S,k=clamp(Math.min(W/1300,H/700),.72,1.15);if(!u||u.olu||O.sade)return;
  const F=p=>{v.copy(p).applyMatrix4(cam.matrixWorldInverse);const on=v.z<0;v.applyMatrix4(cam.projectionMatrix);return[(v.x+1)*W/2,(1-v.y)*H/2,on]};
  const L=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()},yaz=(t,x,y,c=C,b=13,al='center')=>{g.font=`700 ${b*k}px ${MONO}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle='rgba(0,0,0,.55)';g.fillText(t,x+1,y+1);g.fillStyle=c;g.fillText(t,x,y)};
  g.lineWidth=1.7*k;g.lineCap='round';
  // burun yönü ve fare nişanı
  const[bx,by,bo]=F(v2.copy(u.pos).addScaledVector(u.f,900));
  if(bo){g.strokeStyle=C;const s=9*k;L(bx-s*2,by,bx-s*.8,by);L(bx+s*.8,by,bx+s*2,by);L(bx,by-s*2,bx,by-s*.8);g.fillStyle=C;g.fillRect(bx-1.2,by-1.2,2.4,2.4);
    const c0=O.kok?112*k:215*k,tab=(x,y,d,w,n)=>{g.save();g.beginPath();g.rect(x-w,y-18*k,w*2,40*k);g.clip();const A=d*57.296;for(let a=Math.ceil((A-n)/5)*5;a<=A+n;a+=5){const X=x+(a-A)/n*w,b=((a%360)+360)%360;L(X,y,X,y+(a%10?4:8)*k);if(a%30===0)yaz(b===0?'K':b===90?'D':b===180?'G':b===270?'B':String(b/10|0),X,y-8*k,C,10)}g.restore();L(x,y+10*k,x-5*k,y+17*k);L(x,y+10*k,x+5*k,y+17*k)};
    g.save();g.translate(bx,by);g.rotate(-u.roll);g.globalAlpha=.55;const w=70*k;L(-w-30*k,0,-34*k,0,-34*k,7*k);L(w+30*k,0,34*k,0,34*k,7*k);
    if(O.burun){const pd=H/2/Math.tan(cam.fov*Math.PI/360)*Math.tan(Math.PI/180),p=u.pitch*57.296;g.font=`700 ${10*k}px ${MONO}`;g.fillStyle=C;for(let a=Math.ceil((p-14)/5)*5;a<=p+14;a+=5){const y=(p-a)*pd;if(Math.abs(y)>150*k)continue;const s=a?38*k:95*k;if(a<0)g.setLineDash([6*k,5*k]);L(-s,y,-16*k,y);L(16*k,y,s,y);g.setLineDash([]);if(a){g.textAlign='left';g.fillText(a,s+5*k,y)}}}
    g.restore();g.globalAlpha=.85;yaz(Math.round(u.spd*3.6),bx-c0,by,C,17,'right');yaz('KM/S',bx-c0,by+16*k,C,9,'right');yaz('M '+(u.spd/335).toFixed(2).replace('.',','),bx-c0,by+31*k,C,11,'right');yaz('G '+u.g.toFixed(1).replace('.',','),bx-c0,by+46*k,u.g>7.5?'#ffb84d':C,11,'right');
    const yk=Math.max(0,Math.round(u.pos.y-zemin(u.pos.x,u.pos.z)));yaz(yk,bx+c0,by,C,17,'left');yaz('YERDEN M',bx+c0,by+16*k,C,9,'left');const vy=Math.round(u.vel.y);yaz((vy>0?'+':'')+vy+' M/SN',bx+c0,by+31*k,C,11,'left');yaz('GAZ %'+Math.round(u.c.thr*100)+(u.c.ab?' AB':''),bx+c0,by+46*k,C,11,'left');
    if(W>820)tab(W/2,H-34*k,Math.atan2(-u.f.x,u.f.z),150*k,45);if(u.tk<1){const a=u.tk<.05;yaz(a?'TAKIM AÇIK':'TAKIM HAREKETLİ',W/2,H-72*k,a?C:'#ffb84d',11)}if(u.fren)yaz('FREN',W/2,H-90*k,'#ffb84d',11);g.globalAlpha=1}
  if(O.nisan){const[x,y,o]=F(v2.copy(u.pos).addScaledVector(O.nisan,900));if(o){g.strokeStyle='#fff';g.globalAlpha=.9;g.beginPath();g.arc(x,y,13*k,0,7);g.stroke();g.globalAlpha=1}}
  // hedefler
  const kenar=(p,c,t,b)=>{let[x,y,o]=F(p);x-=W/2;y-=H/2;if(!o){x=-x;y=-y}const mx=W*.43,my=H*.31,q=Math.max(Math.abs(x)/mx,Math.abs(y)/my);if(o&&q<1)return[x+W/2,y+H/2,1];if(b)return[0,0,0];if(!o&&q<1){const e=1/Math.max(q,.01);x*=e;y*=e}else{x/=q;y/=q}const X=x+W/2,Y=y+H/2;g.save();g.translate(X,Y);g.rotate(Math.atan2(y,x));g.fillStyle=c;g.beginPath();g.moveTo(13*k,0);g.lineTo(-7*k,8*k);g.lineTo(-3*k,0);g.lineTo(-7*k,-8*k);g.fill();g.restore();if(t)yaz(t,X,Y+20*k,c,11);return[X,Y,0]};
  if(S)for(const h of S.hedef){if(h.olu)continue;const D=h.pos.distanceTo(u.pos);if(D>(h.yer?6500:5200)||(!h.ana&&h!==O.hedef&&D>(h.tur==='sam'||h.tur==='aaa'?1300:0)))continue;const c=h.tur==='ucak'?'#ff6a4d':h.ana?'#ffc24a':'#d8d0bd',sec=O.hedef===h,[x,y,i]=kenar(h.pos,c,h.ana?(D/1000).toFixed(1)+' km':'',!h.ana);if(!i)continue;
    const b=clamp(h.r*700/D,9,46)*k;g.strokeStyle=c;g.globalAlpha=sec?1:.7;const e=b*.4;for(const[a,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])L(x+a*b,y+d*(b-e),x+a*b,y+d*b,x+a*(b-e),y+d*b);
    if(sec||h.tur==='ucak')yaz(sec?`${h.ad} ${(D/1000).toFixed(1)} km`:(D/1000).toFixed(1),x,y+b+12*k,c,sec?12:10);if(h.can<h.mc){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-20*k,y-b-10*k,40*k,4*k);g.fillStyle=c;g.fillRect(x-20*k,y-b-10*k,40*k*h.can/h.mc,4*k)}
    if(sec&&O.kilit>0){const r=(b+12*k)*(1.9-.9*O.kilit),t=O.kilit>=1;g.strokeStyle=t?'#ff3d2e':'#fff';g.lineWidth=(t?2.6:1.6)*k;g.beginPath();for(let q=0;q<4;q++){const a=q*1.571+.785+(1-O.kilit)*2;g.moveTo(x+Math.cos(a-.5)*r,y+Math.sin(a-.5)*r);g.arc(x,y,r,a-.5,a+.5)}g.stroke();g.lineWidth=1.7*k;if(t)yaz('KİLİT',x,y-b-22*k,'#ff5a45',12)}
    if(sec&&h.tur==='ucak'&&D<1100){const[a,d,o]=F(S.onle(u.pos,h.pos,h.vel,900+u.spd));if(o){g.strokeStyle='#fff';g.globalAlpha=1;g.beginPath();g.arc(a,d,7*k,0,7);g.stroke();L(x,y,a,d)}}g.globalAlpha=1}
  if(O.nokta){const D=O.nokta.distanceTo(u.pos),[x,y,i]=kenar(O.nokta,'#8fd3ff',(D/1000).toFixed(1)+' km');if(i){g.strokeStyle='#8fd3ff';g.beginPath();g.moveTo(x,y-14*k);g.lineTo(x+14*k,y);g.lineTo(x,y+14*k);g.lineTo(x-14*k,y);g.closePath();g.stroke();yaz((D/1000).toFixed(1)+' km',x,y+26*k,'#8fd3ff',12)}}
  // bombanın düşeceği yer
  if(O.dusus&&O.yakinYer){const[x,y,o]=F(O.dusus);if(o){const h=O.uzerinde;g.strokeStyle=h?'#ff3d2e':'#ffe08a';g.beginPath();g.arc(x,y,15*k,0,7);g.stroke();g.fillStyle=g.strokeStyle;g.fillRect(x-2,y-2,4,4);yaz(h?'ŞİMDİ BIRAK · B':'BOMBA',x,y+27*k,g.strokeStyle,h?13:10)}}
  // gelen füzeler
  if(S){let yk=1e9;for(const f of S.fuze)if(f.h===u){const D=f.p.distanceTo(u.pos);yk=Math.min(yk,D);const[x,y,i]=kenar(f.p,'#ff3d2e',Math.round(D)+' m');if(i){g.strokeStyle='#ff3d2e';g.beginPath();g.moveTo(x,y-10*k);g.lineTo(x+9*k,y+7*k);g.lineTo(x-9*k,y+7*k);g.closePath();g.stroke()}}O.tehdit=yk}
  if(O.cal>0){g.strokeStyle='#fff';g.globalAlpha=O.cal;const a=6*k,b=14*k;for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])L(bx+x*a,by+y*a,bx+x*b,by+y*b);g.globalAlpha=1}
  // radar
  if(S&&O.radar){const r=62*k,x=W-r-24*k,y=H-r-24*k;g.fillStyle='rgba(6,14,10,.62)';g.strokeStyle='rgba(157,255,180,.45)';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.globalAlpha=.5;g.beginPath();g.arc(x,y,r*.5,0,7);g.stroke();g.globalAlpha=1;g.fillStyle=C;g.beginPath();g.moveTo(x,y-6*k);g.lineTo(x+4*k,y+5*k);g.lineTo(x-4*k,y+5*k);g.fill();
    const c=Math.cos(u.yaw),s=Math.sin(u.yaw),n=(p,q,b)=>{const a=p.x-u.pos.x,d=p.z-u.pos.z,on=a*s+d*c,sa=-(a*c-d*s);let m=Math.hypot(on,sa)/4000;const e=m>1?1/m:1;g.fillStyle=q;g.fillRect(x+sa/4000*r*e-b/2,y-on/4000*r*e-b/2,b,b)};
    for(const h of S.hedef)if(!h.olu)n(h.pos,h.tur==='ucak'?'#ff6a4d':h.ana?'#ffc24a':'#a39c8b',(h.ana?5:3.5)*k);for(const f of S.fuze)if(f.h===u)n(f.p,'#ff3d2e',4*k);if(O.us)n({x:O.us.x,z:O.us.z},'#8fd3ff',5*k);if(O.nokta)n(O.nokta,'#8fd3ff',6*k)}
}
