// Köşe gölgesi: tools/ao.py modelin her köşesine ne kadar kapalı kaldığını yazar (_OCC), burada ışığa uygulanır.
// Özniteliği olmayan parçada değer 0 gelir, yani hiçbir şey değişmez.
export function golgele(m){
  if(!m?.isMeshStandardMaterial||m.userData.occ)return;m.userData.occ=1;
  const eski=m.onBeforeCompile,ad=m.customProgramCacheKey();
  m.onBeforeCompile=(s,r)=>{eski.call(m,s,r);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float _occ;varying float vOcc;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOcc=_occ;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vOcc;').replace('#include <aomap_fragment>',`#include <aomap_fragment>
{float a=clamp(1.-vOcc*1.12,0.,1.),q=mix(.50,1.,a);reflectedLight.indirectDiffuse*=a;reflectedLight.indirectSpecular*=a*a;reflectedLight.directDiffuse*=q;reflectedLight.directSpecular*=q*a;}`)};
  m.customProgramCacheKey=()=>'occ1|'+ad;m.needsUpdate=true;
}
