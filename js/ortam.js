// Uçağa yansıyan çevre: hangar (tavan lambaları, gri duvarlar) ve açık gökyüzü. Renkler nötr, yoksa gri boya mavi ve sarı görünür.
import * as THREE from 'three';
export function ortamlar(ren){
  const P=new THREE.PMREMGenerator(ren),C=(c,i=1)=>new THREE.Color(c).multiplyScalar(i);
  const h=new THREE.Scene(),kutu=new THREE.Mesh(new THREE.BoxGeometry(60,20,60),['#4b4e52','#4b4e52','#26282b','#5a5b5a','#55585c','#3d4043'].map(c=>new THREE.MeshBasicMaterial({color:C(c),side:THREE.BackSide})));kutu.position.y=4;h.add(kutu);
  const pan=(w,l,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),new THREE.MeshBasicMaterial({color:C(c,i),side:2}));m.position.set(x,y,z);m.lookAt(x*(Math.abs(y)>9?1:0),y>9?0:y,z*(y>9?1:0));h.add(m)};
  for(let x=-18;x<=18;x+=9){const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,.2,44),new THREE.MeshBasicMaterial({color:C('#fff6ea',9)}));m.position.set(x,12,0);h.add(m)}
  pan(52,3.4,0,8,-29,'#e6eefa',2.6);pan(40,12,0,3,29,'#f4f1ea',1.3);
  const hangar=P.fromScene(h,.02).texture;
  const g=new THREE.Scene(),gok=new THREE.Mesh(new THREE.SphereGeometry(50,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;void main(){vec3 n=normalize(d);float y=n.y;vec3 u=mix(vec3(1.05,1.10,1.16),vec3(.30,.43,.66),pow(smoothstep(0.,.9,y),.55)),a=mix(vec3(.62,.64,.64),vec3(.26,.28,.29),smoothstep(0.,-.5,y));
      gl_FragColor=vec4(mix(a,u,smoothstep(-.03,.03,y))+vec3(5.,4.7,4.2)*pow(max(dot(n,normalize(vec3(.5,.7,.5))),0.),60.),1.);}`}));g.add(gok);
  const acik=P.fromScene(g,.02).texture;P.dispose();return{hangar,acik};
}
