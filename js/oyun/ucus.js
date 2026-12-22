// Uçuş fiziği ve otomatik kumanda. Oyuncu da düşmanlar da aynı uçağı aynı kurallarla uçurur.
import * as THREE from 'three';
import {clamp,lerp} from '../util.js';
import {zemin} from './dunya.js';
// can, tonoz/yunuslama hızı (rad/sn), hız (m/sn), kamera, silah yükleri
export const TIP={
  F16:{ad:'F-16',v0:185,mn:105,mx:250,ab:135,rr:4.2,pr:1.15,d:20,can:100,top:1,fuze:6,bomba:4,flare:12},
  KAAN:{ad:'KAAN',v0:195,mn:105,mx:265,ab:140,rr:4,pr:1.18,d:25,can:120,top:1.15,fuze:8,bomba:4,flare:14},
  HURJET:{ad:'HÜRJET',v0:175,mn:95,mx:235,ab:115,rr:3.9,pr:1.15,d:18,can:95,top:1,fuze:6,bomba:4,flare:12},
  HURKUS:{ad:'HÜRKUŞ',v0:130,mn:70,mx:175,ab:25,rr:3,pr:1.05,d:16,can:95,top:1.1,fuze:4,bomba:6,flare:14},
  KIZILELMA:{ad:'KIZILELMA',v0:175,mn:95,mx:235,ab:60,rr:3.6,pr:1.1,d:20,can:105,top:1,fuze:8,bomba:4,flare:12},
  AKINCI:{ad:'AKINCI',v0:120,mn:65,mx:160,ab:20,rr:1.7,pr:.72,d:29,can:150,top:.9,fuze:10,bomba:8,flare:20},
  TB2:{ad:'TB2',v0:100,mn:55,mx:135,ab:18,rr:2,pr:.85,d:17,can:85,top:.8,fuze:6,bomba:4,flare:18},
  ANKA3:{ad:'ANKA-3',v0:165,mn:90,mx:215,ab:40,rr:2.9,pr:.95,d:17,can:100,top:.95,fuze:6,bomba:6,flare:14},
  AKSUNGUR:{ad:'AKSUNGUR',v0:110,mn:60,mx:145,ab:18,rr:1.6,pr:.7,d:32,can:150,top:.9,fuze:10,bomba:8,flare:20}};
const X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1),qa=new THREE.Quaternion(),v=new THREE.Vector3(),qi=new THREE.Quaternion();
export class Ucak{
  constructor(T){this.T=T;this.pos=new THREE.Vector3();this.q=new THREE.Quaternion();this.f=new THREE.Vector3(0,0,1);this.ust=new THREE.Vector3(0,1,0);this.sag=new THREE.Vector3(-1,0,0);this.c={x:0,y:0,z:0,thr:.6,ab:false};this.sifir()}
  sifir(){Object.assign(this,{spd:this.T.v0,sx:0,sy:0,sz:0,g:1,gk:0,fig:null,stall:0,roll:0,pitch:0,yaw:0,tk:1,tkH:1,fren:false,yak:1,yerde:false,dum:0,bp:0,yan:0,atla:0,inisBek:0});this.c.thr=.6;this.c.ab=false}
  koy(x,y,z,yaw=0){this.pos.set(x,y,z);this.q.setFromAxisAngle(Y,yaw);this.eksen()}
  eksen(){const s=this;s.f.copy(Z).applyQuaternion(s.q);s.ust.copy(Y).applyQuaternion(s.q);s.sag.set(-1,0,0).applyQuaternion(s.q);s.pitch=Math.asin(clamp(s.f.y,-1,1));s.yaw=Math.atan2(s.f.x,s.f.z);s.roll=Math.atan2(-s.sag.y,s.ust.y)}
  don(a,r){this.q.multiply(qa.setFromAxisAngle(a,r))}
  figur(k){if(!this.fig)this.fig={k,a:0,y:Math.sign(this.sx)||1}}
  /** burnu verilen dünya yönüne getirecek kumandayı üretir: önce yatar, sonra çeker */
  yonel(d,sert=1){const l=v.copy(d).applyQuaternion(qi.copy(this.q).invert()),x=-l.x,y=l.y,ac=Math.acos(clamp(l.z,-1,1)),c=this.c;
    const k=clamp((ac-.02)/.16),kes=clamp(x*5*sert,-1,1)*(l.z<0?1:1),duz=clamp(-this.roll*1.3,-1,1);
    c.x=lerp(duz,kes,k);c.y=clamp(y*5*sert,-1,1);c.z=clamp(x*3,-1,1);if(l.z<-.2&&Math.abs(y)<.35)c.y=1;return ac}
  /** pist üstünde: gaz, fren, burun tekeriyle dönüş; kalkış hızında burun kalkar */
  yerAdim(dt){const s=this,T=s.T,c=s.c,vr=T.mn*.62,ab=c.ab&&T.ab>0,mt=s.yak>0?1:0;s.yakit(dt,ab);
    const a=mt*(c.thr*T.mx*.036+(ab?T.mx*.022:0))-.00042*s.spd*s.spd-(s.spd>.1?.35:0)-(s.fren||c.thr<.04?s.fren?9:4.5:0);s.spd=Math.max(0,s.spd+a*dt);
    s.sx+=(0-s.sx)*(1-Math.exp(-dt*6));s.sy+=(c.y-s.sy)*(1-Math.exp(-dt*5));const y=s.yaw+s.dum*Math.min(s.spd/7,1)*.62/(1+s.spd*.035)*dt;
    const hed=s.sy>.1&&s.spd>vr*.88?.17*Math.min(1,s.sy*1.5):0;s.bp+=clamp(hed-s.bp,-.16*dt,.13*dt);s.pos.x+=Math.sin(y)*s.spd*dt;s.pos.z+=Math.cos(y)*s.spd*dt;s.pos.y=zemin(s.pos.x,s.pos.z)+(s.hT||2)+Math.sin(s.bp)*1.2;
    s.q.setFromAxisAngle(Y,y).multiply(qa.setFromAxisAngle(X,-s.bp));s.eksen();s.g+=(1-s.g)*(1-Math.exp(-dt*4));s.gk=0;s.stall=0;s.fig=null;if(s.spd>vr&&s.bp>.09){s.yerde=false;s.pos.y+=.3;return'kalkti'}}
  yakit(dt,ab){if(this.sinirsiz)return;this.yak=Math.max(0,this.yak-dt*(this.c.thr*.8+.2+(ab?3:0))/720)}
  adim(dt,elle=true){
    if(this.tkH!==this.tk)this.tk+=clamp(this.tkH-this.tk,-dt/2.2,dt/2.2);if(this.yerde)return this.yerAdim(dt);
    const s=this,T=s.T,c=s.c,e=k=>1-Math.exp(-dt*k);s.sx+=(c.x-s.sx)*e(9);s.sy+=(c.y-s.sy)*e(8);s.sz+=(c.z-s.sz)*e(6);
    const ab=c.ab&&T.ab>0,ac=1-s.tk,bos=s.yak<=0,want=(bos?T.mn*.7:lerp(T.mn*lerp(.9,.58,ac),T.mx*lerp(1,.62,ac),c.thr)+(ab?T.ab*(1-ac*.7):0))*(s.fren?.72:1),vs=T.mn*lerp(.72,.47,ac),et=clamp((s.spd-vs*.7)/(T.v0-vs*.7),.2,1.2);s.stall+=((s.spd<vs?1:0)-s.stall)*e(3);
    let rr=s.sx*T.rr*et,pr=(s.sy>0?s.sy:s.sy*.6)*T.pr*et,yr=s.sz*.4*et;
    if(s.fig){const F=s.fig;if(F.k==='tonoz'){const w=Math.PI*2/1.05;rr=F.y*w;pr=.06;F.a+=w*dt}else{const w=Math.max(T.pr,.95)*Math.max(et,.8)*1.15;pr=w;rr*=.15;F.a+=w*dt}if(F.a>=Math.PI*2)s.fig=null}
    else if(elle&&Math.abs(c.x)<.05&&Math.abs(s.roll)<1.4)rr-=s.roll*1.1*et;
    s.don(X,-pr*dt);s.don(Z,rr*dt);s.don(Y,-yr*dt);s.eksen();
    if(!s.fig)s.q.premultiply(qa.setFromAxisAngle(Y,-Math.sin(s.roll)*Math.cos(s.pitch)*.42*Math.min(1,et)*dt));
    if(s.stall>.05)s.q.premultiply(qa.setFromAxisAngle(v.copy(s.sag),-s.stall*.9*Math.cos(s.pitch)*dt*(s.ust.y>0?1:-1)));
    s.q.normalize();s.eksen();
    s.yakit(dt,ab);s.spd+=(want-s.spd)*e(want>s.spd?.8:s.fren?.9:.45)-9.81*s.f.y*.8*dt-Math.abs(pr)*s.spd*.045*dt;s.spd=Math.max(s.spd,28);
    s.g+=(clamp(1+pr*s.spd/9.81*.42,-3,9.6)-s.g)*e(4);s.gk=clamp(s.gk+(s.g>8.6?(s.g-8.6)*.12:-.6)*dt,0,.55);
    s.pos.addScaledVector(s.f,s.spd*dt);if(s.pos.y>4200)s.pos.y=4200}
}
