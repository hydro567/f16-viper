# F-16 Viper

Kaydırarak keşfedilen 3D F-16 tanıtım sitesi. Uçak modeli Blender'da kodla sıfırdan üretildi, sahneler three.js ile çiziliyor.

**Canlı:** https://hydro567.github.io/f16-viper/

- **Hangar:** açılışta dokuz uçak yan yana; birini seçip onun sitesini aç (adres örneği: `#kaan`)
- **F-16 sitesi:** gece pistinden kalkış, şehir, hangar, teknik görünüm ve özellikler
- **Türk uçaklarının siteleri:** KAAN, HÜRJET, HÜRKUŞ, KIZILELMA, AKINCI, TB2, ANKA-3 ve AKSUNGUR; her biri hangarda tanıtım, bulutların içinden geçilen dört bölümlük görev uçuşu, dört ilgi noktalı mühendislik bölümü ve teknik tablo
- **Sen uçur:** 14 kapılı vadi parkuru, dokuz uçaktan biriyle; tonoz (R), takla (T), dümen (Q/E), hız düşünce stall ve vite, yüksek G’de kararma
- **Yükünü seç:** ağırlık ve itki/ağırlık oranı seçime göre değişir
- **Görüş modları:** normal, gece görüşü, termal (kısayol: V)

## Bilgisayarda çalıştırma

`BASLAT.bat` dosyasını aç ya da `node server.js` yazıp http://localhost:5190 adresine git.

## Kodu derleme

Kaynak kod `js/` içinde, site derlenmiş `app.js` dosyasını kullanır:

```
npx esbuild js/main.js --bundle --minify --format=esm --target=es2022 --alias:three=./vendor/build/three.module.js --outfile=app.js
```

## Modeli yeniden üretme

```
blender -b -P blender/f16.py -- assets/f16.glb
blender -b -P blender/cockpit.py -- assets/cockpit.glb
blender -b -P blender/filo.py -- assets/filo.glb
py tools/kucult.py assets/f16.glb assets/f16.glb
py tools/kucult.py assets/filo.glb assets/filo.glb
py tools/kucult.py assets/cockpit.glb assets/cockpit.glb
```

Uçak modelleri açık kaynaklardaki ölçülere göre yapılmış sadeleştirilmiş temsillerdir.

`vendor/` klasöründeki [three.js](https://threejs.org) MIT lisanslıdır.

## Oyun (`/oyun/`)

Aynı uçak modelleriyle çalışan ayrı bir sayfa.

- **Görevler:** beş bölümlük kısa hikâye.
- **Hızlı savaş:** düşman ve kol arkadaşı sayısını seç, dalga dalga savaş. Rekor saklanır.
- **Serbest uçuş:** pistten kalk, ateş alanını vur, in, yakıt ve silah al.
- 1-9 tuşları uçuş sırasında bile uçağı değiştirir. Dört saat, beş hava durumu, kokpit ve sensör kamerası, iniş takımı, yakıt, paraşüt, ses duvarı.

Kaynak `js/oyun/` içinde: `dunya.js` arazi ve gökyüzü, `bulut.js` hacimli bulut denizi, `ucus.js` uçuş ve yer fiziği, `savas.js` silahlar ve düşmanlar, `ek.js` havaalanı ve paraşüt, `gorev.js` hikâye, `kaplama.js` boyalar, `hud.js` gösterge, `ses.js` sesler, `oyun.js` ana akış.

- `bash tools/derle.sh` siteyi ve oyunu birlikte derler.
- `node tools/arazi.mjs KLASOR` ardından `py tools/arazi.py KLASOR` dağları yeniden üretir (akarsu aşındırması, `assets/arazi`).
- `py tools/telsiz.py` telsiz konuşmalarını yeniden üretir.

## Notlar
- `tools/ao.py`: modellerin köşe gölgesini glb dosyasına yazar. `filo.glb` veya `f16.glb` yeniden üretilirse tekrar çalıştırılmalı.
- `js/hat.js`, `js/panel.js`: panel çizgileri, perçinler, kapaklar ve kir. Ölçüler `hat.js` başındaki tabloda.
- `js/egzoz.js`: yapraklı egzoz lülesi ve kabin camı.
- `js/yuzey.js` köşe gölgesini ışığa uygular, `js/ortam.js` yansıma ortamlarını kurar, `js/parla.js` hafif parlama ve dar görüntü tamponu.
- Hız ölçümü: `/?site=KAAN&p=8.8&bench` sonucu `window.BENCH`, gölgelendirici hatalarını görmek için `?hata`.
- Asıl hedef dahili (Intel) ekran kartıdır; tarayıcılar çoğu dizüstünde onu kullanır.
- `js/kalite.js` görüntü kalitesini hıza göre ayarlar (site ve oyun ortak). Düşük ayar hiçbir zaman kaydedilmez, kenar yumuşatma kapanmaz. `?basamak=0..4` ile sabitlenir.
- `js/golge.js` yumuşak gölge süzgeci; malzemelerden önce yüklenmeli.
