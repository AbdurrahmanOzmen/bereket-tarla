# Bereket Çiftliği

GitHub Pages üzerinde doğrudan yayınlanabilen, Three.js tabanlı Türkçe 3D çiftlik oyunu.

## Yayınlama

Depodaki dosyaları GitHub Pages kaynağına yükleyin. Derleme adımı gerekmez.

## Yeni sürüm notları

- Modern cam efektli HUD: seviye/XP/para, görev takibi, keşif durumu ve alt hızlı araç çubuğu.
- Daha izometrik başlangıç kamera açısı; mevcut yakınlaştırma ve serbest kamera döndürme kontrolleri korunur.
- Yürüme modu: alt araç çubuğundan "Yürü" seçilip zemine dokunularak çiftçi hedefe gönderilebilir.
- Seviye 4 ve 350💰 ile açılan Kuzey Vadisi: orman, odun toplama, nehir, köprü, balık tutma, köy sakini, değirmen, taş ocağı ve meyve bahçesi.
- Pamuk ekini seviye 3'te, inek ahırı hayvanı seviye 5'te, meyve bahçesi toplaması seviye 8'de açılır.
- Yeni bölge ve kaynak ilerlemesi mevcut yerel kayıt nesnesiyle saklanır; eski kayıtlar korunur.

## Teknik not

Bu paket, mevcut tek dosyalı Three.js r128 / JavaScript sürümünü geriye dönük uyumlu tutan oynanabilir bir genişletmedir. Dünya ve karakterlerin bir bölümü hâlâ kodla oluşturulan geometriler kullanır. TypeScript'e tam geçiş ve GLTF/GLB sanat varlıklarının üretim hattına alınması ayrı bir sonraki geliştirme aşamasıdır; bu sürümde bunların tamamlandığı iddia edilmez.

- Telefon portre görünümünde de oynanabilir; ekranı yatay çevirmek zorunlu değildir.
- Mini haritadan dokunarak kamera odağı değiştirilebilir.
- Hazır ürünler ve hayvan ürünleri tek tuşla toplanabilir.
- Kayıtlar mevcut `bereket` anahtarından geriye dönük uyumlulukla yüklenir; düzenli, çift kademeli yerel yedek ve sayfa kapanırken kayıt yapılır.
- Ayarlar içindeki kayıt merkezinden JSON yedeği kopyalanabilir, indirilebilir ve doğrulanarak geri yüklenebilir.
- PWA çevrimdışı kabuk önbelleği güncellendi.

## Kayıt hakkında

Oyun aynı tarayıcı ve cihazda otomatik kaydeder. Tarayıcı verileri temizlenirse veya başka cihaza geçilirse Ayarlar → İlerleme yedeği bölümünden indirilen JSON yedeğini geri yükleyin. GitHub Pages tek başına cihazlar arası bulut senkronizasyonu sağlamaz.
