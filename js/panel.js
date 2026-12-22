// Gövdeye panel çizgileri, perçin sıraları, kir ve yıpranma: modelin kendi koordinatında çizilir
export function panelle(m){
  m.customProgramCacheKey=()=>'panel4';
  m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLp=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vLp;
float ph(float n){return fract(sin(n*91.7)*43758.55);}
float pn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));
 return mix(mix(mix(ph(n),ph(n+1.),f.x),mix(ph(n+57.),ph(n+58.),f.x),f.y),mix(mix(ph(n+113.),ph(n+114.),f.x),mix(ph(n+170.),ph(n+171.),f.x),f.y),f.z);}
float cizgi(float x,float s,float w){float d=abs(fract(x/s+.5)-.5)*s,a=fwidth(x)*.9;return (1.-smoothstep(w,w+a,d))*(1.-smoothstep(.006,.03,a));}
float percin(float x,float y,float s,float w){vec2 q=vec2(abs(fract(x/s+.5)-.5)*s-w*3.5,(fract(y/.085)-.5)*.085);float a=fwidth(y);return (1.-smoothstep(.0035,.0035+a,length(q)))*(1.-smoothstep(.004,.015,a));}
float pKir=0.,pCiz=0.,pH=0.;`)
    .replace('#include <color_fragment>',`#include <color_fragment>
{vec3 p=vLp;float zc=floor(p.z/1.25),ox=ph(zc)*.6;
 float l1=cizgi(p.z,1.25,.0032),l2=cizgi(p.x+ox*.3,1.55,.003)*smoothstep(1.2,1.5,abs(p.x)),l3=0.;
 float r=max(percin(p.z,p.x+p.y,1.25,.005),percin(p.x+ox*.3,p.z,1.55,.005)*smoothstep(1.2,1.5,abs(p.x)));
 pCiz=max(max(l1,l2),l3);pH=-pCiz*.0022+r*.0010;
 float n=pn(p*1.7)*.6+pn(p*6.3)*.4,iz=pn(vec3(p.x*9.,p.y*9.,p.z*.35));
 pKir=clamp(n*.7+iz*.5-.35,0.,1.)*(.6+.4*smoothstep(.5,-1.,p.y));
 float hc=zc+floor((p.x+ox*.3)/1.55+.5)*7.,ak=exp(-fract(p.z/1.25+.5)*5.)*pn(vec3(p.x*14.,p.y*14.,zc))*pn(p*1.1);
 diffuseColor.rgb*=(1.-.34*pCiz)*(1.-.13*pKir)*(1.-.12*r)*(.955+.09*ph(hc))*(.96+.08*pn(p*.9))*(1.-.16*ak);}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);
 vec3 gr=sign(dt)*(dFdx(pH)*r1+dFdy(pH)*r2);normal=normalize(abs(dt)*normal-gr);}`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.20*pKir+.10*pCiz-.10*smoothstep(.35,.8,pn(vLp*1.3)),.04,1.);');
  };
  m.needsUpdate=true;
}
