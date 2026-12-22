# Bereket Çiftliği

GitHub Pages üzerinde doğrudan yayınlanabilen, Three.js tabanlı Türkçe 3D çiftlik oyunu.

## Yayınlama

Depodaki dosyaları GitHub Pages kaynağına yükleyin. Derleme adımı gerekmez.

## Görsel tasarım uygulaması – V3

- Konsept görselindeki cam efektli oyun HUD düzeni oyunun gerçek arayüzüne uygulandı.
- Çiftçi profil rozeti, seviye/XP/para göstergeleri ve görev kartı yenilendi.
- Mini harita sağ üst bölgesine taşındı; Harita düğmesiyle açılıp kapatılabilir.
- Alt ekim/hasat/envanter/inşa/yürüme araç çubuğu daha belirgin ve dokunmatik kullanıma uygun hale getirildi.
- Oyun içi işlem pencereleri küçültülerek ekranı daha az kaplayacak şekilde düzenlendi.
- Başlangıç kamera kadrajı çiftçi ve ana çiftliği daha yakından gösterecek biçimde ayarlandı.
- Görevler düğmesi görev panelini açıp kapatır.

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


## V4 – Mobil arayüz ve etkileşim düzeltmeleri

- Mobil HUD panelleri kompaktlaştırıldı; sol üst profil/para ve sağ üst kısayollar ayrı satırlara yerleştirildi.
- Görevler ve harita panelleri başlangıçta kapalıdır; üst düğmelerle açılıp kapatılır. Harita panelinden Ana Çiftlik ve açılmış Kuzey Vadisi hedeflerine gidilebilir.
- Ekim, hasat, envanter ve inşa pencereleri mobilde alt tarafta sınırlı yükseklikte, kendi içinde kaydırılabilir şekilde düzenlendi.
- Dokunarak yürüme modu kamera sürüklemesinden ayrıldı; mod açıkken yüzeye dokunma hedef seçer, mod kapalıyken kamera hareketi normal çalışır.
- Arı kovanlarında uçan arı modelleri, göletlerde hareket eden balık modelleri eklendi.
- Köprü, ahşap döşemesi ve korkuluklarıyla 3D sahnede kullanılabilir geçiş olarak düzenlendi.

Not: Proje şu an Three.js r128 tabanlı, prosedürel 3D geometri kullanır. GLTF/GLB harici karakter paketi bu sürümde eklenmemiştir.
