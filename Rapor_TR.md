# PRAVDA II v2.1.1 • Bakım raporu

25 Aralık 2026

## Açılış ve harita

GitHub Pages ana sayfası oyunu doğrudan sunar. Eski bağlantı yeni girişe gider. Web sürümünde model ve dokular ayrı dosyalardan yüklenir. Bu paketteki index.html ise model ve dokuları içinde taşır. ZIP’i çıkarıp index.html dosyasını tarayıcıda açın. Uydu görüntüleri ve çevrimiçi harita servisleri internet gerektirir.

WebGL başlatılamazsa harita uydu veya standart 2D katmana döner. Kaldırılan katmanın gecikmiş yakınlaştırma işlemleri atlanır. Harita betiği 12 saniye içinde gelmezse bekleme sonlanır. Kayıtlı harita seçimi, stiller tanımlandıktan sonra uygulanır.

## Kayıtlar

Kayıt biçimi v5 olarak kaldı. İçe aktarmada tarih ve harita verilerinin uzunluğu denetlenir. Kayıt penceresi yeniden açıldığında silme onayı sıfırlanır. Tarayıcı kayıt veritabanını kapatırsa sonraki işlem bağlantıyı yeniden açabilir. Kayıtlar tarayıcıya bağlıdır. Web sitesinden yerel dosyaya geçerken kayıtları dışa ve içe aktarın.

## Denetim

Canlı v2.1.0 sürümünde Chasiv Yar seçildiğinde jumpTo hatası tekrarlandı. Node.js ile iki dağıtımın betikleri derlendi. node audit.cjs komutu kayıt doğrulamasını, eşzamanlı işlem kilidini ve harita katmanı hatalarını benzetimle sınar. Fiziksel telefon, donanım hızlandırmalı FPV ve uzun kampanya performansı bu testin kapsamı dışında. Oynanış dengesi değiştirilmedi.

## Canlı denetimde bulunan kayıt engeli

Chasiv Yar’da boş yuvaya kayıt sırasında oyun “Invalid control grid” hatası verdi. Harita 4 kodunu kullanıyor, eski denetim yalnızca 0–3 aralığını kabul ediyordu. Denetim 0–4 olarak düzeltildi. Gerçek başlangıç haritasındaki 336.885 hücre ve geçersiz 5 kodu regresyon testine eklendi.
