# F-16 Viper

Kaydırarak keşfedilen 3D F-16 tanıtım sitesi. Uçak modeli Blender'da kodla sıfırdan üretildi, sahneler three.js ile çiziliyor.

**Canlı:** https://hydro567.github.io/f16-viper/

- Gece pistinden kalkış, şehir, hangar, teknik görünüm ve özellikler
- **Türk uçakları:** KAAN, HÜRJET, HÜRKUŞ, KIZILELMA, AKINCI, TB2, ANKA-3 ve AKSUNGUR; her biri ayrı model (hareketli kanatçık, flap, dümen, iniş takımı, kanopi) ve dört bölümlük ayrı sahne
- **Sen uçur:** 14 kapılı vadi parkuru, dokuz uçaktan biriyle; F-16 tarzı HUD, F-16 kokpiti, diğerlerinde pilot ya da burun kamerası görüşü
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
