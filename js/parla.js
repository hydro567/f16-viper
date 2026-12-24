// Hafif parlama: parlak yerler 1/4 çözünürlükte ayıklanır, 1/8 - 1/16 - 1/32'de bulanıklaşır, son geçişte tek seferde eklenir.
// Hazır UnrealBloomPass ana tampona geri yazdığı için dahili ekran kartında kare başına 4 ms yiyordu.
import * as THREE from 'three';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const PAR_U=()=>({tP1:{value:null},tP2:{value:null},tP3:{value:null},uPar:{value:0}});
export const PAR_F=`uniform sampler2D tP1,tP2,tP3;uniform float uPar;vec3 parla(vec2 q){return uPar>0.?(texture2D(tP1,q).rgb*.9+texture2D(tP2,q).rgb*1.1+texture2D(tP3,q).rgb*.9)*uPar:vec3(0.);}`;
export function parla(U,guc,esik){
  const rt=()=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),A=rt(),L=[0,1,2].map(()=>[rt(),rt()]);
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),S=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;S.add(q);
  const mt=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 v;uniform sampler2D t;uniform vec2 d;'+f,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.NoBlending});
  const sec=mt({t:{value:null},d:{value:new THREE.Vector2()},e:{value:esik}},`uniform float e;vec3 g(vec2 o){vec3 c=min(texture2D(t,v+o*d).rgb,vec3(30.));float l=dot(c,vec3(.299,.587,.114));return c*smoothstep(e,e+.25,l);}
    void main(){gl_FragColor=vec4((g(vec2(1.,1.))+g(vec2(-1.,1.))+g(vec2(1.,-1.))+g(vec2(-1.,-1.)))*.25,1.);}`);
  const bul=mt({t:{value:null},d:{value:new THREE.Vector2()}},`void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
  const ciz=(r,m,t,h,x,y)=>{q.material=m;m.uniforms.t.value=t;m.uniforms.d.value.set(x,y);r.setRenderTarget(h);r.render(S,cam)};
  L.forEach((l,i)=>U['tP'+(i+1)].value=l[1].texture);
  let ac=true,W=4,H=4;const P={strength:guc,needsSwap:false,renderToScreen:false,clear:false,isPass:true,
    get enabled(){return ac},set enabled(v){ac=v;if(!v)U.uPar.value=0},
    setSize(w,h){W=w;H=h;const b=(r,k)=>r.setSize(Math.max(1,w/k|0),Math.max(1,h/k|0));b(A,4);L.forEach((l,i)=>l.forEach(r=>b(r,8<<i)))},
    render(r,_w,oku){U.uPar.value=P.strength;ciz(r,sec,oku.texture,A,1/W,1/H);let k=A;for(const[a,b]of L){ciz(r,bul,k.texture,a,1/a.width,0);ciz(r,bul,a.texture,b,0,1/b.height);k=b}},
    dispose(){}};return P}
// Ana tampon: kanal başına 11-11-10 bit (yarı bellek), derinlik çözümlemesi atlanır
export const tampon=(ren,samples)=>{const r=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples});r.texture.format='RGB';r.texture.internalFormat='R11F_G11F_B10F';return r};
export const derinlikAtla=(ren,comp)=>{for(const r of[comp.renderTarget1,comp.renderTarget2])ren.properties.get(r).__ignoreDepthValues=true};
