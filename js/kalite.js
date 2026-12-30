// Görüntü kalitesi: yalnız uzun süren yavaşlıkta bir basamak iner, rahatlayınca geri çıkar, hiçbir şeyi hatırlamaz.
// Eskisi 60 Hz ekranda bir daha çıkamıyordu ve düşük ayarı tarayıcıya kaydediyordu; site bulanık kalıyordu.
// Kenar yumuşatma hiçbir basamakta kapanmaz, çözünürlük son basamak dışında sayfa pikselinin altına inmez.
//            çarpan  yumuşatma  gölge aralığı  parlama
export const BASAMAK=[[1,4,1,1],[1,2,1,1],[.86,2,1,1],[.74,2,2,1],[.62,2,2,0]];
export function kalite({comp,bloom,ust,ilk=0,uygula}){
  const K={k:-1,pr:ust,golge:1,ilk},son=BASAMAK.length-1,Y={};let sahne='',d=[],kotu=0,iyi=0,bekle=6,dene=false;
  K.kur=k=>{k=Math.max(ilk,Math.min(son,k));if(k===K.k)return;K.k=k;const[c,s,g,p]=BASAMAK[k];
    for(const r of[comp.renderTarget1,comp.renderTarget2])if(r.samples!==s){r.samples=s;r.dispose()}
    bloom.enabled=!!p;K.golge=g;const pr=Math.min(ust,Math.max(k===son?.8:1,ust*c));if(Math.abs(pr-K.pr)>.01||!K.hazir){K.pr=pr;K.hazir=true;uygula(pr)}};
  const sifir=()=>{d=[];kotu=iyi=0};
  K.sahne=k=>{if(k===sahne)return;Y[sahne]=K.k;sahne=k;sifir();dene=false;K.kur(Y[k]??K.k)};
  K.olc=dt=>{if(document.hidden){sifir();return}if(dt>.25)return;d.push(dt*1000);if(d.length<40&&d.reduce((a,b)=>a+b,0)<1500)return;
    const yavas=d.filter(x=>x>24).length/d.length,agir=d.slice().sort((a,b)=>a-b)[d.length>>1]>42;d=[];
    if(yavas>.3){iyi=0;if(++kotu>=(agir?2:4)||dene){if(dene)bekle=Math.min(200,bekle*3);dene=false;kotu=0;K.kur(K.k+1)}}
    else{kotu=0;if(yavas<.08){if(++iyi>=bekle&&K.k>ilk){iyi=0;dene=true;K.kur(K.k-1)}else if(iyi>4)dene=false}}};
  return K}
