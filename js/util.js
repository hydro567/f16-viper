import * as THREE from 'three';
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const seg=(p,a,b)=>clamp((p-a)/(b-a));
export const smooth=t=>t*t*(3-2*t);
export const inOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const out3=t=>1-Math.pow(1-t,3);
export const win=(p,a,b,f=.18)=>Math.min(smooth(seg(p,a,a+f)),1-smooth(seg(p,b-f,b)));
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/** [[p, değer|dizi], ...] arasında yumuşak geçiş */
export function keys(p,k){
  if(p<=k[0][0])return k[0][1];
  for(let i=1;i<k.length;i++)if(p<=k[i][0]){const t=smooth(seg(p,k[i-1][0],k[i][0])),a=k[i-1][1],b=k[i][1];return Array.isArray(a)?a.map((v,j)=>lerp(v,b[j],t)):lerp(a,b,t)}
  return k[k.length-1][1];
}
export function canvasTex(w,h,draw,{srgb=true,repeat=false}={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=16;return t;
}
/** Parlayan ışık noktaları (pist lambası, yıldız, sokak lambası) */
export const glowUniforms={uH:{value:800}};
export function glows(list,{soft=1,fog=0}={}){
  const g=new THREE.BufferGeometry(),n=list.length,p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n),col=new THREE.Color();
  list.forEach((l,i)=>{p.set(l.p,i*3);col.set(l.c||'#ffd9a0').multiplyScalar(l.i||1);c.set([col.r,col.g,col.b],i*3);s[i]=l.s||1});
  g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('size',new THREE.BufferAttribute(s,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uH:glowUniforms.uH,uSoft:{value:soft},uFog:{value:fog},uI:{value:1}},
    vertexShader:`attribute float size;attribute vec3 color;varying vec3 vC;uniform float uH,uFog;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float d=-m.z;vC=color*exp(-d*uFog);gl_Position=projectionMatrix*m;float px=size*uH/d;vC*=min(1.,px*px/4.);gl_PointSize=clamp(px,2.,420.);}`,
    fragmentShader:`varying vec3 vC;uniform float uSoft,uI;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float core=smoothstep(.22,.0,r)*1.6;float h=pow(1.-r,2.4)*uSoft;gl_FragColor=vec4(vC*(core+h)*uI,1.);}`});
  const o=new THREE.Points(g,m);o.frustumCulled=false;return o;
}
export const starList=(n,R,seed=1,minY=-.05)=>{const r=rng(seed),a=[];while(a.length<n){const y=lerp(minY,1,r()),t=r()*6.283,k=Math.sqrt(1-y*y);a.push({p:[Math.cos(t)*k*R,y*R,Math.sin(t)*k*R],s:R*(.0022+.003*r()*r()),i:.25+.75*r()*r(),c:r()<.2?'#ffd9b0':r()<.3?'#b9cdff':'#ffffff'})}return a};
