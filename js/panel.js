// Gövde yüzeyi: panel çizgileri ve perçinler (hat.js dokusundan), kir, yıpranma ve sacın hafif dalgası
import {bosHat,DC,DP,kirDoku} from './hat.js';
/** h: {t: doku, w, h: atlasın metre boyu, z: görünmez uçak mı}; doku sonradan m.userData.hat.tHat ile takılabilir */
export function panelle(m,h={}){
  const U=m.userData.hat={tHat:{value:h.t||bosHat},tKir:{value:kirDoku()},uHat:{value:[h.w||1,h.h||1,h.z?1:0]},uAt:{value:h.at||[0,0,0,0]},uAl:{value:h.al||[0,0,-1,0]}};
  m.customProgramCacheKey=()=>'panel14';
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aAp,aAn;varying vec3 vLp,vAp,vAn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=position;vAp=aAp;vAn=aAn;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vLp,vAp,vAn;uniform sampler2D tHat,tKir;uniform vec3 uHat;uniform vec4 uAt,uAl;vec2 pU;
// boya üstten ve yandan izdüşümle gelir; geçiş yüzey yüzey değil piksel piksel yapılır, sınırda basamak olmaz
vec2 uYan(){return (vAn.x>0.?vec2(vAp.y+uAt.y,uAt.z-vAp.z):vec2(uAt.w-vAp.y,uAl.x-vAp.z))/uHat.xy;}
vec2 uUst(){return vec2(vAn.z<0.&&uAl.z>0.?uAl.y+vAp.x:uAt.x-vAp.x,vAp.y+uAt.y)/uHat.xy;}
float pKir=0.,pCiz=0.,pBant=0.,pH=0.,pPer=0.,pG=0.,pN=.5;`)
    .replace('#include <map_fragment>',`
#ifdef USE_MAP
{vec2 a=uUst(),b=uYan();float k=abs(vAn.x)/max(length(vAn),1e-4),o=abs(vAn.x)/max(abs(vAn.z)*1.15,1e-4),t=smoothstep(.9,1.12,o)*step(.3,k)*(1.-step(.36,abs(vAn.y)/max(length(vAn),1e-4)));
 vec2 ax=dFdx(vAp.xy),ay=dFdy(vAp.xy),bx=dFdx(vAp.yz),by=dFdy(vAp.yz);
 vec4 q=vec4(0.);if(t<.999)q+=textureGrad(map,a,ax/uHat.xy,ay/uHat.xy)*(1.-t);if(t>.001)q+=textureGrad(map,b,bx/uHat.xy,by/uHat.xy)*t;diffuseColor*=q;pU=t>.5?b:a;pG=t>.5?length(abs(bx)+abs(by)):length(abs(ax)+abs(ay));}
#endif`)
    .replace('#include <color_fragment>',`#include <color_fragment>
{vec3 p=vLp;vec2 km=pU*uHat.xy;float kl=log2(max(pG*256.,1.));vec4 K=textureLod(tKir,km*.11,kl-3.2);float n1=K.r,n2=textureLod(tKir,km*.47,kl-1.1).r,iz=K.g,yak=0.;pN=K.b;
#ifdef USE_MAP
 float T=uHat.x/float(textureSize(tHat,0).x);vec2 e=textureLod(tHat,pU,log2(max(pG/T,1.))*.8).rg,ew=vec2(${(DC*2).toFixed(3)},${DP.toFixed(3)});
 // işaret iki çizginin ortasında da değişir; en yakın hücre gerçekten çizgiye yakın değilse sayma
 float en=abs(texelFetch(tHat,ivec2(pU*vec2(textureSize(tHat,0))),0).r-.5);e=vec2(max(abs(e.x-.5),en-.5*T/ew.x*1.5),e.y)*ew;
 float px=max(pG*.6,1e-5);
 pCiz=(1.-smoothstep(.0020,.0020+px*1.15,e.x))*min(1.,.0050/px);
 pPer=(1.-smoothstep(max(.0046,T*.42),max(.0046,T*.42)+px,e.y))*min(1.,.006/px)*(1.-pCiz);
 yak=exp(-e.x*34.)*step(e.x,.068);
 pBant=uHat.z*(1.-smoothstep(.026,.026+px,e.x))*min(1.,.05/px);
#endif
 pH=-pCiz*.0020+pPer*.0006*(1.-2.*uHat.z)+(n1*.0045+n2*.0007)*(1.-.75*uHat.z);
 pKir=clamp(n1*.42+n2*.28+iz*.5-.35,0.,1.)*(.6+.4*smoothstep(.5,-1.,p.y));
 float ak=yak*smoothstep(.35,.85,iz*.6+n2*.5);
 diffuseColor.rgb*=(1.-.52*pCiz)*(1.-.13*pKir)*(1.-.22*pPer)*(.95+.10*n1)*(1.-.17*ak)*(1.+.085*pBant*(1.-pCiz));}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);
 vec3 gr=sign(dt)*(dFdx(pH)*r1+dFdy(pH)*r2);normal=normalize(abs(dt)*normal-gr);}`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.22*pKir+.15*pCiz-.12*smoothstep(.35,.8,pN)-.06*pBant,.04,1.);')
    // mat boya yalayan açıda ayna gibi parlamasın, bayraklar ve künyeler solmasın
    .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.75;material.specularF90=.5;');
  };
  m.needsUpdate=true;
}
/** her köşeye uçağın kendi koordinatını yazar (x, burundan uzaklık, yükseklik); kumanda yüzeyi dönse de boya kaymaz */
export function yerYaz(root,s0,x0,s1,re=/^Body/){root.updateMatrixWorld(true);const M=root.matrixWorld.clone().invert(),m=M.clone();
  root.traverse(o=>{if(!o.isMesh||!re.test(o.material.name))return;const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,A=new Float32Array(p.count*3),B=new Float32Array(p.count*3);m.multiplyMatrices(M,o.matrixWorld);const e=m.elements;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=n.getX(i),b=n.getY(i),c=n.getZ(i);A.set([e[0]*x+e[4]*y+e[8]*z+e[12],s0-(e[2]*x+e[6]*y+e[10]*z+e[14]),e[1]*x+e[5]*y+e[9]*z+e[13]],i*3);B.set([e[0]*a+e[4]*b+e[8]*c,-(e[2]*a+e[6]*b+e[10]*c),e[1]*a+e[5]*b+e[9]*c],i*3)}
    // kanat hücum kenarı köşeli görünmesin: yakın açılı yüzeylerin normalleri birleşir
    {const G={},N=[];for(let i=0;i<p.count;i++){(G[[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*2e3)).join()]??=[]).push(i);const v=[n.getX(i),n.getY(i),n.getZ(i)],L=Math.hypot(...v)||1;N.push(v.map(q=>q/L))}
      const F=new Float32Array(p.count*3);for(const k in G)for(const i of G[k]){let x=0,y=0,z=0;const a=N[i],s=new Set;for(const j of G[k]){const b=N[j],h=b.map(v=>Math.round(v*40)).join();if(s.has(h)||a[0]*b[0]+a[1]*b[1]+a[2]*b[2]<.6)continue;s.add(h);x+=b[0];y+=b[1];z+=b[2]}const L=Math.hypot(x,y,z)||1;F.set([x/L,y/L,z/L],i*3)}g.setAttribute('normal',new p.constructor(F,3))}
    if(x0)for(let i=0;i<p.count;i++)if(Math.abs(A[i*3])>x0&&A[i*3+1]<s1)B.set([0,0,B[i*3+2]<0?-1:1],i*3); // kanat altı askılarına gövdenin adı yansımasın
    const K=p.constructor;g.setAttribute('aAp',new K(A,3));g.setAttribute('aAn',new K(B,3))})}
/** takım, mühimmat ve küçük parçalar: kir, yağ akıntısı, füzelerde ek yeri ve uyarı kuşağı */
export function eskit(m){m.customProgramCacheKey=()=>'eskit2';m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aBt;varying float vBt;varying vec3 vLe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLe=position;vBt=aBt;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vBt;varying vec3 vLe;float eh(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float en(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(eh(i),eh(i+vec3(1,0,0)),f.x),mix(eh(i+vec3(0,1,0)),eh(i+vec3(1,1,0)),f.x),f.y),mix(mix(eh(i+vec3(0,0,1)),eh(i+vec3(1,0,1)),f.x),mix(eh(i+vec3(0,1,1)),eh(i+vec3(1,1,1)),f.x),f.y),f.z);}float eK=0.;`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{float a=en(vLe*vec3(3.1,1.3,2.3)),b=en(vLe*vec3(38.,4.,38.));eK=smoothstep(.35,1.,a*.7+b*.4);diffuseColor.rgb*=1.-.16*eK;
 if(vBt>.5){float t=vBt-1.,w=fwidth(t)+1e-5;
  #define KUS(c,g) (1.-smoothstep(g,g+w,abs(t-c)))
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.33,.02),KUS(.30,.011));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.06,.03),KUS(.74,.011));
  diffuseColor.rgb*=1.-.6*max(max(KUS(.17,.0015),KUS(.40,.0015)),max(KUS(.60,.0015),KUS(.84,.0015)));}}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.15*eK,.04,1.);')}}
/** füze ve bomba gövdelerine boyuna konumu yazar (1..2) */
export function kusak(root){root.traverse(o=>{if(!o.isMesh||!/^(Missile|Store|White|Gear)$/.test(o.material.name))return;const g=o.geometry,p=g.attributes.position;g.computeBoundingBox();const b=g.boundingBox,L=b.max.z-b.min.z,w=Math.max(b.max.x-b.min.x,b.max.y-b.min.y),v=o.material.name==='Missile'&&L>w*4&&w<.35,a=new Float32Array(p.count);if(v)for(let i=0;i<p.count;i++)a[i]=1+(b.max.z-p.getZ(i))/L;g.setAttribute('aBt',new p.constructor(a,1))})}
