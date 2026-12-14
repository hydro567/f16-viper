// Sekmeli bölümlerin metinleri (diğer metinler index.html içinde)
export const ARMS=[
 {t:'GBU-31',n:'GBU-31 JDAM',k:'HASSAS GÜDÜM KİTLİ BOMBA',d:'Standart 925 kg sınıfı Mk 84 gövdesine takılan kuyruk kiti, serbest düşen bombayı güdümlü mühimmata çevirir. Bırakıldıktan sonra koordinata kendi yönelir; gece, bulut ve toz etkilemez.',s:[['Kapasite','2 adet'],['Ağırlık','≈ 925 kg'],['Güdüm','GPS / INS'],['Menzil','≈ 28 km']]},
 {t:'AIM-120',n:'AIM-120 AMRAAM',k:'GÖRÜŞ ÖTESİ HAVA-HAVA FÜZESİ',d:'Kendi radarını taşır. Son aşamada hedefi kendisi izlediği için pilot atıştan sonra dönüp uzaklaşabilir.',s:[['Kapasite','6 adede kadar'],['Ağırlık','≈ 160 kg'],['Güdüm','Aktif radar'],['Hız','≈ Mach 4']]},
 {t:'AIM-9X',n:'AIM-9X Sidewinder',k:'KISA MENZİL, ISI GÜDÜMLÜ',d:'Yakın hava muharebesi için. Kızılötesi görüntüleyici başlığı kaska bağlı nişangâhla çalışır; pilot başını çevirip baktığı hedefe kilitlenebilir.',s:[['Kapasite','6 adede kadar'],['Ağırlık','≈ 85 kg'],['Güdüm','Kızılötesi'],['Uzunluk','3,02 m']]},
 {t:'M61A1',n:'M61A1 Vulcan',k:'GÖVDE İÇİ 20 MM TOP',d:'Kokpitin hemen arkasında, sol tarafa gömülü altı namlulu döner top. Namlular sırayla ateşlendiği için yüksek atış hızında bile aşırı ısınmaz.',s:[['Mermi','511 adet'],['Atış hızı','6.000 / dk'],['Kalibre','20 mm'],['Namlu','6, döner']]}];
export const ENG=[
 {t:'S-01',n:'Gövdeyle kaynaşan kanat',b:'40° ok açısı',d:'Kanat gövdeye keskin bir köşeyle değil, yumuşak bir geçişle bağlanır. Öne uzanan strake’ler yüksek hücum açısında girdap üretir, bu girdaplar kanat üstündeki akışı tutar. Sonuç: dar dönüşte fazladan taşıma.'},
 {t:'S-02',n:'Kabarcık kanopi',b:'360° görüş',d:'Pilotun önünü kesen bir çerçeve yok. Koltuk 30° geriye yatık, kumanda kolu sağ yan konsolda. İkisi birlikte pilotun 9 g altında bilincini ve kontrolünü korumasına yardım eder.'},
 {t:'S-03',n:'Karın altı hava alığı',b:'Sabit geometri',d:'Alık gövdenin altında olduğu için burun yukarı kalktığında bile motor düzgün hava alır. Hareketli parçası olmadığı için hafiftir ve bakımı kolaydır.'},
 {t:'S-04',n:'Tek motor, art yakıcı',b:'131 kN itki',d:'F110-GE-129 turbofan, hafif yüklü bir F-16’yı kendi ağırlığından fazla itkiyle iter. Açılıp kapanan lüle, art yakıcı devreye girince genişler.'}];

// Türk uçakları: filo.js içindeki SIRA ile aynı sırada
export const FILO=[
 {t:'KAAN',k:'Pilotlu · 5. nesil savaş uçağı',d:'TUSAŞ’ın geliştirdiği çift motorlu savaş uçağı. Füzelerini gövde içinde taşır; kanat altı boş kaldığı için radarda daha az iz bırakır.',s:[['İlk uçuş','Şubat 2024'],['Azami hız','Mach 1,8'],['Uzunluk','≈ 21 m']]},
 {t:'HÜRJET',k:'Pilotlu · Jet eğitim uçağı',d:'Pilot adaylarını F-16 ve KAAN’a hazırlamak için tasarlanan, sesten hızlı ve iki kişilik jet. Hafif taarruz görevi de yapabilir.',s:[['İlk uçuş','Nisan 2023'],['Azami hız','Mach 1,4'],['Uzunluk','13,6 m']]},
 {t:'HÜRKUŞ',k:'Pilotlu · Temel eğitim uçağı',d:'1.600 beygirlik turboprop motorlu, iki kişilik eğitim uçağı. Adını, kendi uçağını yapan havacı Vecihi Hürkuş’tan alır.',s:[['İlk uçuş','Ağustos 2013'],['Azami hız','574 km/sa'],['Kanat açıklığı','9,96 m']]},
 {t:'KIZILELMA',k:'İnsansız · Jet motorlu savaş uçağı',d:'Baykar’ın jet motorlu insansız savaş uçağı. TCG Anadolu gibi kısa pistli gemilerden kalkıp inebilecek şekilde tasarlandı.',s:[['İlk uçuş','Aralık 2022'],['Kalkış ağırlığı','8,5 ton'],['Uzunluk','14,7 m']]},
 {t:'AKINCI',k:'İnsansız · Taarruzi İHA (TİHA)',d:'Çift turboprop motorlu, yüksek irtifada uçan büyük bir SİHA. Testte 45.118 feet’e, yani yaklaşık 13.750 metreye çıktı.',s:[['İlk uçuş','Aralık 2019'],['Havada kalış','24 saat'],['Kanat açıklığı','20 m']]},
 {t:'BAYRAKTAR TB2',k:'İnsansız · Silahlı İHA (SİHA)',d:'Türkiye’nin en tanınan SİHA’sı. Burnunun altındaki kamera hedefi bulur ve lazerle işaretler, dört akıllı mühimmat taşır.',s:[['İlk uçuş','Ağustos 2014'],['Rekor uçuş','27 sa 3 dk'],['Kanat açıklığı','12 m']]},
 {t:'ANKA-3',k:'İnsansız · Uçan kanat',d:'TUSAŞ’ın kuyruğu olmayan jet motorlu insansız uçağı. Düz gövdesi radar dalgalarını geldiği yere değil, yana saçar.',s:[['İlk uçuş','Aralık 2023'],['Havada kalış','10 saat'],['Kanat açıklığı','12,5 m']]},
 {t:'AKSUNGUR',k:'İnsansız · Deniz karakol ve SİHA',d:'İki dizel motoruyla günlerce havada kalabilen TUSAŞ SİHA’sı. Denizaltı arama şamandırası da taşıyabilir.',s:[['İlk uçuş','Mart 2019'],['Havada kalış','50 saat'],['Kanat açıklığı','24 m']]}];
