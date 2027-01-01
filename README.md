# Arsabile

Yamaç evi için 3B gezinti, kat planları ve merdiven kesiti. Arazi ve sınır temsilidir; uygulama projesi değildir.

`index.html` dosyasını WebGL destekli bir tarayıcıda açın veya `python3 -m http.server 8000` çalıştırıp `http://localhost:8000` adresine gidin. Derleme gerekmez.

- `index.html`: sayfa ve 2B çizimler
- `style.css`: görünüm; `theme.js` ve `plans.js`: arayüz
- `scene.js`: 3B sahne; `vendor/three.js`: Three.js ve eklentileri

## SketchUp’ta düzenleme

SketchUp’ta **Dosya → İçe Aktar → COLLADA (.dae)** yoluyla [arsabile.dae](arsabile.dae) dosyasını açın. Model metre ölçeğindedir. Geniş arazi nedeniyle ev küçük görünürse **Anahat (Outliner)** panelinde `Cevre` grubunu gizleyip `Ev` grubuna yakınlaşın.

Bu dosya 3B sahnenin sabit bir kopyasıdır; `scene.js` değiştiğinde otomatik güncellenmez. Tarayıcıdaki dokular ve su efekti yerine düz renkler kullanılmıştır.
