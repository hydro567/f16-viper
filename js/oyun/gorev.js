// Hikâye ve görevler. Her adımda bir amaç var; uçak düşerse son adımdan devam edilir.
import {nehir} from './dunya.js';
export const KISI={k:['DEFNE','Harekât odası'],p:['POYRAZ','Kol arkadaşın'],g:['GÖLGE','Kara Filo']};
// telsiz cümleleri: ses dosyaları da bu metinlerden üretilir
export const SOZ={
  k_1a:'Şahin, ben harekât odası. Nehir boyunca işaretli halkalardan geç, uçağa ısın.',
  k_1b:'Güzel uçuş. Şimdi asıl iş: Kara Filo nehrin kıyısına bir gözcü karakolu kurmuş. Yok et.',
  k_1c:'Karakol sustu. Eve dön Şahin, seni bekleyen daha büyük bir dosya var.',
  p_1:'Ben Poyraz, yukarıdan izliyorum. Fena değilsin çaylak.',
  k_2a:'Üç radar bölgeyi kapatıyor. Alçaktan git, tepelerin arkasında kal. Yüksek uçarsan seni görürler.',
  k_2b:'Bir radar gitti. Devam et.',
  k_2c:'Seni gördüler! İki av uçağı kalkıyor.',
  k_2d:'Gökyüzü kör oldu. Artık cephaneliğe giden yol açık.',
  k_3a:'Hedef cephanelik. Bütün depoları vur. Uçaksavarlara dikkat et.',
  p_3:'Depolar patlayınca ortalık karışacak. Sakın arkana bakma, sadece kaç.',
  k_3b:'Bütün depolar havaya uçtu! Şahin, hemen çık oradan. Sınıra kadar gaz kesme!',
  k_3c:'Füze geliyor! Fişek at ve sert dön!',
  k_3d:'Sınırı geçtin. Harika iş çıkardın.',
  k_4a:'Kara Filo planları hücumbotlarla kaçırıyor. Nehirdeki botları durdur.',
  k_4b:'Botlar battı ama gökyüzü kalabalıklaştı. Av uçakları geliyor.',
  p_4:'Şahin, sol kanadındayım. Birlikte temizleyelim.',
  g_4:'Demek o uçağı sen uçuruyorsun. Yakında görüşeceğiz.',
  k_4c:'Hava temiz. Bu Gölge denen pilotun kim olduğunu bulacağız.',
  k_5a:'Burası ana üs. Önce hava savunmasını sustur, sonra planların saklandığı hangarı vur.',
  k_5b:'Hangar yok oldu! Çalınan planlar artık yok.',
  g_5a:'Hangarımı yaktın. Şimdi benim gökyüzümden çıkamazsın.',
  g_5b:'Yoruldun mu Şahin? Ben daha yeni başlıyorum.',
  g_5c:'Bu kopya... seninki kadar iyi değilmiş...',
  k_5c:'Gölge düştü! Kara Filo bitti. Eve hoş geldin Şahin.',
  k_can:'Şahin, ağır hasar aldın! Biraz geri çekil.',
  k_vur:'Hedef vuruldu.',k_dus:'Düşman uçağı düştü!'};
const kiyi=(z,k,u=300)=>[nehir(z)+k*u,z];
// hedef satırı: [tür, x farkı, z farkı, ek ayar]
export const GOREV=[
  {ad:'Nehir devriyesi',saat:'gunduz',ozet:'Kara Filo adlı paralı hava çetesi uçak planlarını çaldı ve kendi kopyalarını yapıyor. İlk izleri nehrin kıyısında bulundu.',
   duz:[[...kiyi(6900,1),120,14]],
   adim:[{t:'halka',n:6,m:'Halkalardan geç',s:['k_1a','p_1'],z:0},{t:'vur',m:'Gözcü karakolunu yok et',s:['k_1b'],z:4600,h:[['kule',0,10],['kamyon',-45,-25],['kamyon',-20,-50],['tank',48,20],['radar',-20,62]].map(a=>[...a])}],son:'k_1c'},
  {ad:'Kör nokta',saat:'safak',hava:'yagmur',ozet:'Cephaneliğe giden yolu üç radar koruyor. Sisin altından, tepelerin arasından geçip hepsini sustur.',
   duz:[[...kiyi(4200,-1),90,16],[...kiyi(6600,1),90,18],[...kiyi(9200,-1),100,16]],
   adim:[{t:'vur',m:'Üç radarı yok et',s:['k_2a'],z:0,irtifa:150,h:[['radar',0,0,{d:0}],['aaa',42,-30,{d:0,ana:false}],['radar',0,0,{d:1}],['aaa',-45,-20,{d:1,ana:false}],['kamyon',30,30,{d:1,ana:false}],['radar',0,0,{d:2}],['sam',55,10,{d:2,ana:false}],['aaa',-48,-30,{d:2,ana:false}]]}],son:'k_2d'},
  {ad:'Cephanelik',saat:'aksam',hava:'acik',ozet:'Bütün bombalar tek vadide duruyor. Hepsini havaya uçur, sonra düşman bölgesinden sağ çık.',
   duz:[[...kiyi(5600,1,380),190,18]],
   adim:[{t:'vur',m:'Cephaneliği yok et',s:['k_3a','p_3'],z:0,h:[['depo',-70,-30,{don:.3}],['depo',-10,-50,{don:0}],['depo',50,-20,{don:-.3}],['depo',0,50,{don:1.6}],['tank',90,40,{ana:false}],['tank',108,58,{ana:false}],['kamyon',-40,20,{ana:false}],['kamyon',-52,40,{ana:false}],['aaa',-125,-60,{ana:false}],['aaa',120,-70,{ana:false}],['sam',-90,110,{ana:false}]]},
     {t:'kac',m:'Sınıra kaç',s:['k_3b'],z:5600,yol:10500,av:2}],son:'k_3d'},
  {ad:'Kızıl gökyüzü',saat:'gunduz',ozet:'Kara Filo elindeki planları nehirden kaçırıyor. Botları batır, sonra gelen av uçaklarını karşıla.',
   duz:[],
   adim:[{t:'vur',m:'Üç hücumbotu batır',s:['k_4a'],z:0,h:[['gemi',0,0,{nz:3300,git:9}],['gemi',0,0,{nz:4300,git:9}],['gemi',0,0,{nz:5400,git:9}]]},
     {t:'hava',m:'Av uçaklarını düşür',s:['k_4b','p_4'],z:5200,dalga:[2,3,4],orta:'g_4',dost:1}],son:'k_4c'},
  {ad:'Gölge',saat:'gece',hava:'acik',ozet:'Ana üs bulundu. Hava savunmasını kır, planların hangarını yak ve filonun as pilotu Gölge ile yüzleş.',
   duz:[[...kiyi(6200,-1,420),230,20],[...kiyi(4300,1),80,16]],
   adim:[{t:'vur',m:'Hava savunmasını sustur',s:['k_5a'],z:0,h:[['sam',0,0,{d:1}],['aaa',-40,30,{d:1}],['sam',-150,-90],['sam',140,120],['aaa',120,-120],['aaa',-120,110],['hangar',0,40,{don:3.14,ana:false,ust:1}],['kule',-60,-40,{ana:false}],['tank',80,20,{ana:false}],['tank',96,38,{ana:false}],['kamyon',30,-50,{ana:false}],['kamyon',44,-62,{ana:false}]]},
     {t:'vur',m:'Plan hangarını vur',s:[],z:3600,h:[['hangar',0,40,{don:3.14}]]},
     {t:'hava',m:'Gölge’yi düşür',s:['k_5b','g_5a'],z:5400,dalga:[[1,'as']],boss:1}],son:'k_5c',bitis:'g_5c'}];
