// Sekmeli bölümlerin metinleri (diğer metinler index.html içinde)
export const ARMS=[
 {t:'GBU-31',n:'GBU-31 JDAM',k:'Hassas güdüm kitli bomba',d:'Standart 925 kg sınıfı Mk 84 gövdesine takılan kuyruk kiti, serbest düşen bombayı güdümlü mühimmata çevirir. Bırakıldıktan sonra koordinata kendi yönelir; gece, bulut ve toz etkilemez.',s:[['Kapasite','2 adet'],['Ağırlık','≈ 925 kg'],['Güdüm','GPS / INS'],['Menzil','≈ 28 km']]},
 {t:'AIM-120',n:'AIM-120 AMRAAM',k:'Görüş ötesi hava-hava füzesi',d:'Kendi radarını taşır. Son aşamada hedefi kendisi izlediği için pilot atıştan sonra dönüp uzaklaşabilir.',s:[['Kapasite','6 adede kadar'],['Ağırlık','≈ 160 kg'],['Güdüm','Aktif radar'],['Hız','≈ Mach 4']]},
 {t:'AIM-9X',n:'AIM-9X Sidewinder',k:'Kısa menzilli, ısı güdümlü füze',d:'Yakın hava muharebesi için. Kızılötesi görüntüleyici başlığı kaska bağlı nişangâhla çalışır; pilot başını çevirip baktığı hedefe kilitlenebilir.',s:[['Kapasite','6 adede kadar'],['Ağırlık','≈ 85 kg'],['Güdüm','Kızılötesi'],['Uzunluk','3,02 m']]},
 {t:'M61A1',n:'M61A1 Vulcan',k:'Gövde içinde 20 mm top',d:'Kokpitin hemen arkasında, sol tarafa gömülü altı namlulu döner top. Namlular sırayla ateşlendiği için yüksek atış hızında bile aşırı ısınmaz.',s:[['Mermi','511 adet'],['Atış hızı','6.000 / dk'],['Kalibre','20 mm'],['Namlu','6, döner']]}];
export const ENG=[
 {t:'S-01',n:'Gövdeyle kaynaşan kanat',b:'40° ok açısı',d:'Kanat gövdeye keskin bir köşeyle değil, yumuşak bir geçişle bağlanır. Öne uzanan strake’ler yüksek hücum açısında girdap üretir, bu girdaplar kanat üstündeki akışı tutar. Sonuç: dar dönüşte fazladan taşıma.'},
 {t:'S-02',n:'Kabarcık kanopi',b:'360° görüş',d:'Pilotun önünü kesen bir çerçeve yok. Koltuk 30° geriye yatık, kumanda kolu sağ yan konsolda. İkisi birlikte pilotun 9 g altında bilincini ve kontrolünü korumasına yardım eder.'},
 {t:'S-03',n:'Karın altı hava alığı',b:'Sabit geometri',d:'Alık gövdenin altında olduğu için burun yukarı kalktığında bile motor düzgün hava alır. Hareketli parçası olmadığı için hafiftir ve bakımı kolaydır.'},
 {t:'S-04',n:'Tek motor, art yakıcı',b:'131 kN itki',d:'F110-GE-129 turbofan, hafif yüklü bir F-16’yı kendi ağırlığından fazla itkiyle iter. Açılıp kapanan lüle, art yakıcı devreye girince genişler.'}];

// Türk uçakları: filo.js içindeki SIRA ile aynı sırada
export const FILO=[
 {t:'KAAN',k:'Pilotlu, 5. nesil savaş uçağı',d:'TUSAŞ’ın geliştirdiği çift motorlu savaş uçağı. Füzelerini gövde içinde taşır; kanat altı boş kaldığı için radarda daha az iz bırakır.',s:[['İlk uçuş','Şubat 2024'],['Azami hız','Mach 1,8'],['Uzunluk','≈ 21 m']]},
 {t:'HÜRJET',k:'Pilotlu, jet eğitim uçağı',d:'Pilot adaylarını F-16 ve KAAN’a hazırlamak için tasarlanan, sesten hızlı ve iki kişilik jet. Hafif taarruz görevi de yapabilir.',s:[['İlk uçuş','Nisan 2023'],['Azami hız','Mach 1,4'],['Uzunluk','13,6 m']]},
 {t:'HÜRKUŞ',k:'Pilotlu, temel eğitim uçağı',d:'1.600 beygirlik turboprop motorlu, iki kişilik eğitim uçağı. Adını, kendi uçağını yapan havacı Vecihi Hürkuş’tan alır.',s:[['İlk uçuş','Ağustos 2013'],['Azami hız','574 km/sa'],['Kanat açıklığı','9,96 m']]},
 {t:'KIZILELMA',k:'İnsansız, jet motorlu savaş uçağı',d:'Baykar’ın jet motorlu insansız savaş uçağı. TCG Anadolu gibi kısa pistli gemilerden kalkıp inebilecek şekilde tasarlandı.',s:[['İlk uçuş','Aralık 2022'],['Kalkış ağırlığı','8,5 ton'],['Uzunluk','14,7 m']]},
 {t:'AKINCI',k:'İnsansız, taarruzi İHA (TİHA)',d:'Çift turboprop motorlu, yüksek irtifada uçan büyük bir SİHA. Testte 45.118 feet’e, yani yaklaşık 13.750 metreye çıktı.',s:[['İlk uçuş','Aralık 2019'],['Havada kalış','24 saat'],['Kanat açıklığı','20 m']]},
 {t:'BAYRAKTAR TB2',k:'İnsansız, silahlı İHA (SİHA)',d:'Türkiye’nin en tanınan SİHA’sı. Burnunun altındaki kamera hedefi bulur ve lazerle işaretler, dört akıllı mühimmat taşır.',s:[['İlk uçuş','Ağustos 2014'],['Rekor uçuş','27 sa 3 dk'],['Kanat açıklığı','12 m']]},
 {t:'ANKA-3',k:'İnsansız, uçan kanat',d:'TUSAŞ’ın kuyruğu olmayan jet motorlu insansız uçağı. Düz gövdesi radar dalgalarını geldiği yere değil, yana saçar.',s:[['İlk uçuş','Aralık 2023'],['Havada kalış','10 saat'],['Kanat açıklığı','12,5 m']]},
 {t:'AKSUNGUR',k:'İnsansız, deniz karakol ve SİHA',d:'İki dizel motoruyla günlerce havada kalabilen TUSAŞ SİHA’sı. Denizaltı arama şamandırası da taşıyabilir.',s:[['İlk uçuş','Mart 2019'],['Havada kalış','50 saat'],['Kanat açıklığı','24 m']]}];

// Uçağa özel sitelerin metinleri. o: dört ilgi noktası [ad, kısa, açıklama, model düğümü ya da [x,y,z]], tb: teknik tablo
export const F16K={t:'F-16',k:'Pilotlu, 4. nesil savaş uçağı',s:[['İlk uçuş','1974'],['Azami hız','Mach 2'],['Üretilen','4.600+']]};
export const DETAY={
 KAAN:{alt:'Türkiye’nin beşinci nesil savaş uçağı',bas:'Radara az görünmek için çizildi',
  o:[['Gövde içi silah yuvası','Kapaklar sadece atışta açılır','Füzeler gövdenin altındaki kapakların arkasında taşınır. Kanat altı boş kaldığı için uçak radara çok daha küçük görünür.','DoorL'],
   ['Tek parça kanopi','Geniş ekranlı kokpit','Pilotun önünde çerçeve yok. Göstergelerin yerini geniş bir dokunmatik ekran ve kaska yansıyan nişangâh alır.','Canopy'],
   ['Eğik çift kuyruk','Gizlilik geometrisi','İki dikey kuyruk dışa doğru eğiktir. Düz ve eğik yüzeyler radar dalgasını geldiği yere değil, yana yansıtır.','RudL'],
   ['Çift motor','İki art yakıcı','Prototiplerde iki F110 turbofan kullanılıyor; ileride yerli motorla uçması planlanıyor.','BurnerL']],
  tb:[['Üretici','TUSAŞ'],['İlk uçuş','21 Şubat 2024'],['Mürettebat','1 pilot'],['Motor','2 × F110 (prototip)'],['Uzunluk','≈ 21 m'],['Kanat açıklığı','≈ 14 m'],['Azami hız','Mach 1,8 (hedef)'],['Silahlar','Gövde içinde ve kanat altında']]},
 HURJET:{alt:'Sesten hızlı jet eğitim uçağı',bas:'F-16 ve KAAN pilotlarını yetiştirecek',
  o:[['Kademeli iki koltuk','Arka koltuk daha yüksekte','Eğitmen arkada, öğrenciden yüksekte oturur ve onun omzunun üstünden ileriyi görür.','Canopy'],
   ['Tek motor','F404 turbofan','Art yakıcılı tek motor uçağı sesten hızlı uçurur. Aynı motor ailesi başka eğitim ve savaş uçaklarında da kullanılıyor.','Nozzle'],
   ['Kanat ucu rayları','Silahlı eğitim','Kanat uçlarındaki raylar ve kanat altı istasyonlarla silahlı eğitim ve hafif taarruz görevi yapabilir.','RailL'],
   ['Yatay kuyruk','Burnu kaldıran yüzey','Kuyruktaki hareketli yüzeyler burnu kaldırıp indirir; manevra eğitiminin büyük kısmı bunlarla yapılır.','StabL']],
  tb:[['Üretici','TUSAŞ'],['İlk uçuş','25 Nisan 2023'],['Mürettebat','2 (öğrenci, eğitmen)'],['Motor','1 × F404'],['Uzunluk','13,6 m'],['Kanat açıklığı','≈ 9,8 m'],['Azami hız','Mach 1,4'],['Servis tavanı','≈ 13.700 m']]},
 HURKUS:{alt:'TUSAŞ’ın tasarladığı ilk eğitim uçağı',bas:'Uçmayı öğreten uçak',
  o:[['Turboprop motor','1.600 beygir','PT6A-68T motoru burundaki pervaneyi çevirir. Pilot adayı jete geçmeden önce burada uçmayı öğrenir.','Prop'],
   ['İki kişilik kokpit','Fırlatma koltukları','Öğrenci önde, eğitmen arkada oturur. İki koltuk da yerdeyken bile çalışabilen fırlatma koltuğudur.','Canopy'],
   ['Kanat altı istasyonlar','HÜRKUŞ-C','Silahlı C modeli kanat altında CİRİT roketi ve küçük akıllı mühimmat taşıyabilir.','MamL'],
   ['Kuyruk','Akrobasiye dayanıklı','Gövde ve kuyruk, takla ve tonoz gibi akrobasi manevralarının yüklerine göre tasarlandı.','ElevL']],
  tb:[['Üretici','TUSAŞ'],['İlk uçuş','29 Ağustos 2013'],['Mürettebat','2'],['Motor','PT6A-68T, 1.600 shp'],['Uzunluk','≈ 11 m'],['Kanat açıklığı','9,96 m'],['Azami hız','574 km/sa'],['Servis tavanı','≈ 10.500 m']]},
 KIZILELMA:{alt:'Gemiden kalkabilen insansız savaş uçağı',bas:'Kısa pistten kalkan insansız jet',
  o:[['Kanardlar','Öndeki küçük kanatlar','Burnun arkasındaki kanardlar çeviklik verir ve kısa mesafede kalkışa yardım eder.','CanardL'],
   ['Gövde içi yuva','Gizli taşıma','Mühimmatı gövde içinde taşıyabildiği için radar izi küçük kalır. Gerekirse kanat altı da kullanılır.','DoorL'],
   ['Burun sensörleri','Pilot yok','Yer istasyonundan izlenir; kalkış, iniş ve rota takibini kendi yapar.','Goz'],
   ['Yan hava girişleri','Tek jet motoru','Gövdenin iki yanındaki eğik hava girişleri tek motoru besler. Dışa eğik iki kuyruk radar dalgasını yana saçar.','Nozzle']],
  tb:[['Üretici','Baykar'],['İlk uçuş','14 Aralık 2022'],['Mürettebat','Yok (insansız)'],['Uzunluk','14,7 m'],['Kanat açıklığı','10 m'],['Azami kalkış ağırlığı','8.500 kg'],['Faydalı yük','1.500 kg'],['Motor','1 turbofan']]},
 AKINCI:{alt:'Yüksek irtifada uçan taarruzi insansız hava aracı',bas:'24 saat havada kalır',
  o:[['Çift turboprop','İki motor','Her kanatta bir turboprop motor var; pervaneler uçağı öne çeker.','PropL'],
   ['Burun altı kamera','Gece ve gündüz','Dönen kamera kızılötesi de görür. Gövdede radar da taşıyabilir.','Goz'],
   ['Kanat altı istasyonlar','≈ 1,5 ton yük','Kanat altında akıllı bomba ve füze taşır.','Yuk1L'],
   ['Uydu bağlantısı','Görüş ötesi','Sırttaki uydu anteni sayesinde yer istasyonundan çok uzakta kontrol edilebilir.',[0,1.02,2.5]]],
  tb:[['Üretici','Baykar'],['İlk uçuş','6 Aralık 2019'],['Mürettebat','Yok (insansız)'],['Kanat açıklığı','20 m'],['Uzunluk','12,2 m'],['Azami kalkış ağırlığı','≈ 6.000 kg'],['İrtifa rekoru','≈ 13.750 m'],['Havada kalış','≈ 24 saat']]},
 TB2:{alt:'Dünyada en çok tanınan Türk SİHA’sı',bas:'Uçuş rekoru 27 saat 3 dakika',
  o:[['Burun altı kamera','Lazerle işaretler','Dönen kamera gündüz ve kızılötesi görüntü alır, hedefi lazerle işaretler.','Goz'],
   ['İtici pervane','Motor arkada','Motor gövdenin arkasındadır ve pervane uçağı iter. Böylece öndeki kameranın görüşü açık kalır.','Prop'],
   ['Dört istasyon','Akıllı mühimmat','Kanat altında dört küçük akıllı mühimmat taşır.','Mam0L'],
   ['Çift kuyruk kirişi','Ters V kuyruk','Kuyruk iki ince kiriş üzerinde durur ve ters V şeklindedir.','ElevL']],
  tb:[['Üretici','Baykar'],['İlk uçuş','2014'],['Mürettebat','Yok (insansız)'],['Kanat açıklığı','12 m'],['Uzunluk','6,5 m'],['Azami kalkış ağırlığı','≈ 700 kg'],['Faydalı yük','≈ 150 kg'],['Rekor uçuş','27 sa 3 dk']]},
 ANKA3:{alt:'Kuyruksuz, jet motorlu insansız uçan kanat',bas:'Kuyruğu olmayan bir jet',
  o:[['Uçan kanat','Dikey kuyruk yok','Gövde ve kanat tek parçadır. Dikey kuyruk olmadığı için yandan bakan radar zor görür.',[0,0,-.4]],
   ['Sırttaki hava girişi','Aşağıdan görünmez','Motorun hava girişi sırtta olduğu için yerdeki radar motorun fanını göremez.',[0,.9,1.7]],
   ['Gövde içi yuva','Gizli taşıma','Mühimmat gövdenin içindeki yuvada taşınır.','DoorL'],
   ['Arka kenar yüzeyleri','Yön ve yunuslama','Uçağın yönünü kanadın arka kenarındaki hareketli yüzeyler verir.','ElevL']],
  tb:[['Üretici','TUSAŞ'],['İlk uçuş','28 Aralık 2023'],['Mürettebat','Yok (insansız)'],['Kanat açıklığı','12,5 m'],['Azami kalkış ağırlığı','≈ 6.500 kg'],['Faydalı yük','≈ 1.200 kg'],['Havada kalış','≈ 10 saat'],['Motor','1 turbofan']]},
 AKSUNGUR:{alt:'Günlerce havada kalabilen deniz karakol SİHA’sı',bas:'50 saat denizin üstünde kalır',
  o:[['İki dizel motor','Az yakıt','Yakıtı az harcayan iki motor sayesinde hafif yükle 50 saate kadar havada kalabilir.','PropL'],
   ['Sonar şamandırası','Denizaltı arama','Gövde altından bırakılan şamandıralar suyun altını dinler.','SonoL'],
   ['Altı istasyon','≈ 750 kg yük','Kanat altında akıllı mühimmat, gözetleme podu ya da şamandıra taşır.','Mam1L'],
   ['24 metre kanat','Uzun ve ince','Uzun ince kanat az sürtünme yaratır; uzun süre havada kalmanın sırrı budur.','AilL']],
  tb:[['Üretici','TUSAŞ'],['İlk uçuş','20 Mart 2019'],['Mürettebat','Yok (insansız)'],['Kanat açıklığı','24 m'],['Uzunluk','≈ 11,6 m'],['Azami kalkış ağırlığı','≈ 3.300 kg'],['Faydalı yük','≈ 750 kg'],['Havada kalış','50 saate kadar']]}};
