# PRAVDA II v2.2.1 • Persistent Progress

28 Aralık 2026

## Nasıl oynanır?

Yeni oyunlarda Balanced seçili gelir. Oyun içindeki Operations menüsünden tempoyu değiştirebilirsin. Saat düğmeleri oyun zamanını, tempo seçenekleri arazi kontrolünün ne kadar çabuk değiştiğini belirler. Eski kayıtlar v5 biçiminde kalır. Eski Realistic 2026 seçimi Simulation, Realistic 2025 ise Realistic olarak görünür.

| Mod | Parsel ilerleme katsayısı | Aylık otomatik ayar |
| --- | ---: | --- |
| Simulation | 1× | Senaryo destekliyorsa isteğe bağlı |
| Realistic | 2× | Senaryo destekliyorsa isteğe bağlı |
| Balanced | 4× | Kapalı |
| Dynamic | 8× | Kapalı |
| Arcade | 15× | Kapalı |

Katsayılar saatlik kontrol birikimine uygulanır. Arazi, mevcut durum ve saatlik hesaplama aralığı gerçekleşen sonucu değiştirir. Bir parsel önce griye, sonra yeni sahibine geçebilir. Her aşama en az bir oyun saati alır. Sabit bir alan kazanımı vaat edilmez.

## Harita ve kayıtlar

Stats → Changes bölümünde 24 saat, 7 gün veya 30 gün seç. Kırmızı ve mavi alanlar el değiştiren toprakları, gri renk ihtilaflı alanları gösterir. Tarih ve karşılaştırma ekranlarında canlı katman kapanır. Savaş sisi açıkken HQ yalnızca kendi tarafının doğrulanmış değişimlerini vurgular. Tüm verilerin görüldüğü canlı görünümde kontrol çubuğu, bekleyen parsellerin bir sonraki aşamaya ne kadar yaklaştığını alan ağırlıklı olarak gösterir. Günlük brüt kazanımlar aynı arazinin tekrar el değiştirmesini içerebilir.

Yakınlaştırma düzeyi 10 itibarıyla parseller doğrudan çizilir. Uzak görünümde son değişimi bilinen parseller sadeleştirmeden korunur. Harita işaretlerinin güncellenmesi artık tam altı saatlik sınıra denk gelen bir kare gerektirmez.

Kesintiye uğrayan ilerlemenin yarı ömrü 24 oyun saatidir. Çok küçük kalıntılar temizlenir. Hedef değiştiğinde birikim yeni hedefe aktarılmaz. Yeni kayıtlar bekleyen değişimlerin süresini ve gün içi değişim geçmişini de taşır. Önceki sürümün kaydetmediği bilgiler geriye dönük üretilemez.

## Test kapsamı

node audit.cjs ve node dynamic-front.cjs komutlarını index.html ile aynı klasörde çalıştır. ZIP sürümünde model ve dokular gömülüdür. Çevrimiçi haritalar internet gerektirir.

Kontrollü test, üç senaryonun sınırlarını ve gerçek ilerleme fonksiyonunu kullanır. Aynı iki parseli, sabit çevreyi ve tekrarlanan yapay girdiyi beş modda 2.160 saat çalıştırır. 7, 30 ve 90. günlerde denetim yapar. Değişimin ilk tamamlandığı saatler sırasıyla 47, 24, 12, 7 ve 4 oldu. Bu testin amacı modların sıralamasını ve tutarlılığını kontrol etmektir. Tam kampanyadaki yapay zekâ, uzun süreli performans ve fiziksel Android cihazlar bu testin dışındadır.

Saatte bir çalışan iki tarama artık yalnızca senaryo hücrelerini dolaşıyor. Chasiv Yar 196, Pokrovsk 1.472, Vostok 2.368 hücre kullanıyor. Tüm harita 336.885 hücre. Son değişim katmanı da ilk taramadan sonra yakın zamanda değişen parselleri izliyor. FPS kazanımı ölçülmedi.

## v2.2.1 düzeltmeleri

Gri kalan hücrede devam eden bir oyun emri, parsellerdeki kontrol değişiminin süresini artık yeniliyor. Süresi biten emir kendiliğinden yenilenmiyor. Taraflar arasında bağlantı ve geçiş denetimleri korunuyor. Bu düzeltme her çatışmanın toprak kazanımıyla sonuçlanacağını garanti etmez.

Stats → Changes altında Gray net, iki taraftan griye geçen alanların toplamından gri bölgeden çıkan alanı düşer. Ukraine → gray yalnızca tek yöndeki geçişleri sayar. Eski günlük kayıtlarda net veri yoksa rapor bunu belirtir. Kursk içinde gri geçişler ayrıca izlenir. dynamic-front.cjs, devam eden emrin süresini, gece yarısında sayaçların devrini ve ters yönlü gri geçişleri denetler.
