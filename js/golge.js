// Yumuşak gölge: hazır süzgeçle aynı sayıda örnek (16), ama daire içine yayılıp her pikselde döndürülür; kenarda basamak kalmaz.
// Yarıçap ışığın shadow.radius değeridir (gölge haritası pikseli). Malzemeler derlenmeden önce yüklenmelidir.
import * as THREE from 'three';
const C=THREE.ShaderChunk,a=C.shadowmap_pars_fragment,b='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',e='#elif defined( SHADOWMAP_TYPE_VSM )',i=a.indexOf(b),j=a.indexOf(e,i);
if(i>0&&j>i)C.shadowmap_pars_fragment=a.slice(0,i)+b+`
  vec2 yt=shadowRadius/shadowMapSize;float ya=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  shadow=0.;for(int yi=0;yi<16;yi++){float yr=sqrt((float(yi)+.5)/16.),yb=ya+float(yi)*2.3999632;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(yb),sin(yb))*yr*yt,shadowCoord.z);}shadow*=1./16.;
`+a.slice(j);
// ışığın gördüğü alanı uçağa göre daralt: aynı harita daha ince ayrıntı verir. yum: kenar yumuşaklığı (metre)
export const golgeAlan=(l,r,yum=.035)=>{const c=l.shadow.camera;if(Math.abs(c.right-r)<.05)return;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix();l.shadow.radius=Math.max(1.4,yum*l.shadow.mapSize.x/(2*r))};
