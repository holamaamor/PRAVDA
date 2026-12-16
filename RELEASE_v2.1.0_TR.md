# PRAVDA v2.1.0 | Living Front I — Front History

## Yapılan değişiklikler
- Mevcut Front Changes grafiği yatay kaydırılabilir; son 365 kayıtlı dönem (gün/hafta/ay seçimine göre) çizilir. Tüm dönemlerin mevcut toplam hesabı değiştirilmedi.
- Küçük değerlerde ters yönde uzayabilen yuvarlak çubuk yolları yerine doğru yönde uzanan dikdörtgen yollar kullanılır.
- Grafik sütunları klavyeden Enter/Space ile seçilebilir. Yenilemede yatay kaydırma ve grafik odağı korunmaya çalışılır. İlk açılış en yeni kayıtlara kaydırılır.
- Eksik dönemler için sıfır değer üretilmez; görüntülenen dönem sayısı belirtilir.
- Ana sürüm kimliği güncellendi, BASLAT.html yeniden üretildi.

## Doğrulama
- node docs/tests/run_all.cjs: 63/63 başarılı. İlk çalıştırmada eski sahte DOM nesnesinde dataset alanı olmadığından 62/63; isteğe bağlı alan kontrolü eklendi, yeniden derlendi ve bütün kontroller geçti.
- Yeni v210_chart_test.cjs: 400 dönemlik geçmiş, 365 dönemlik görünüm sınırı, gerçek indekslerin korunması, boş grafik, HTML kaçış testi.
- Gerçek tarayıcı, canlı kampanya, WebGL ve FPS testleri bu sürümde yapılmadı.

## Kapsam ve sınırlamalar
Bu sürüm yalnızca geçmişin sunumunu değiştirir. Toprak kontrolü, ilerleme hızı, AI, gri bölge, kayıt şeması ve FPV mekanikleri değiştirilmedi. Eski kayıtların gerçek tarayıcıda yüklenmesi ayrıca doğrulanmalıdır. Görüntülenen dönem sınırı tasarım tercihidir. Yeni panel eklenmedi.

## Kullanım
ZIP'i ayrı klasöre çıkar ve BASLAT.html dosyasını aç. Önceki kayıtlarını yedekle. Front Changes > Changes sekmesinde günlük, haftalık ve aylık dönemlere göz at.
