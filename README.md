# Bereket Çiftliği – V6

Three.js r128 tabanlı, Türkçe 3D çiftlik ve yaşam simülasyonu. GitHub Pages üzerinde derleme gerektirmeden yayınlanır.

## V6 – Açılış ekranı, gerçek bölge geçişleri ve dünya genişletmesi

- Üst sol profil/para ve üst sağ görev/harita/ayarlar alanları ayrı güvenli bölgelere yerleştirildi; mobilde sıkıştırıldı.
- Eski HUD, eski hedef düğmesi ve kayıt rozeti gibi üst üste binen arayüz katmanları gizlendi.
- Ekim, hasat, envanter ve inşa pencereleri mobilde ekranın altına sabitlenen, kendi içinde kaydırılabilen kompakt panellerdir. Masaüstünde sağ tarafta sınırlı genişliktedir.
- Binaların ve etkileşimli noktaların üzerindeki sürekli isim etiketleri kapatıldı. Nesneye dokunulduğunda adı kısa bildirim olarak gösterilir.
- Dekoratif inşa nesneleri de seçilebilir hale getirildi; dokunulduğunda adını gösterir.
- Oyun alanının zemin boyutu ve hareket sınırları genişletildi. Yeni Güney Çayırı, gölet, ağaçlık alan ve keşif haritası hedefi eklendi. Kuzey Vadisi önceki açılma koşuluyla korunur.
- At, ahşap çitli manej alanına alındı. Normalde manej çevresinde dolaşır; yarış başlatılınca 12 saniye daha hızlı tur atar.
- Kayıt sistemi mevcut `bereket` anahtarını koruyarak eski kayıtlarla uyumludur. Otomatik kayıt, sayfa gizlenirken/kapanırken anında kayıt, iki yedek anahtarı ve JSON dışa aktarma/geri yükleme bulunur.
- Harici/oturum gerektiren bulut kayıt akışı devre dışı bırakıldı; oyun yerel cihaz kaydının durumunu açıkça gösterir. Farklı cihazlar arasında senkronizasyon için ayrıca bir sunucu hesabı/backend gerekir.
- Service worker önbelleği V5 olarak güncellendi.

## Yayınlama

`bereket-tarla-main` klasörünün içeriğini GitHub Pages deposuna yükleyin. Eski service worker sürümü nedeniyle ilk güncellemede sayfayı yenileyin; gerekirse site verisini bir kez temizleyin. Yerel kayıt `localStorage` içinde saklanır; tarayıcı verileri silinirse JSON yedeğiyle geri yükleyin.

## Teknik kapsam

Bu V5, mevcut tek HTML/JavaScript ve Three.js projesini geliştirir. At ve çevre modelleri prosedürel Three.js geometrileridir; harici GLB/GLTF varlık paketi veya gerçek fizik motoru eklenmiş değildir.


## V6 değişiklikleri

- Açılış ekranında Oyna'ya basılana kadar ekim/hasat/inşa araç çubuğu, HUD, görev ve harita panelleri tamamen gizlenir.
- Mobil ve masaüstü HUD yeniden dengelendi; üst köşeler ve alt araç çubuğu daha küçük güvenli alanlarda tutulur.
- Keşif haritasındaki bölge seçimleri paneli kapatıp kamerayı ve çiftçi hedefini gerçek bölge koordinatlarına taşır; ekranda bölge tanıtımı görünür.
- Kuzey Vadisi Seviye 4'te otomatik açılır; eski kayıtlardaki eksik kilit bayrağı veya ek para talebi oyuncuyu engellemez.
- Dünya zemini ve hareket sınırları büyütüldü. Güney Çayırı geniş gölet, dere, şelale, balık iskelesi, görünür yüzen balıklar, köprü, yoğun orman, meyve bahçesi, kulübe ve pazar alanı içerir.
- Kuzey Vadisi genişletildi; nehir, köprü, orman, köy, değirmen, taş ocağı ve meyve bahçesi aynı keşif alanında bulunur.
- Service worker önbelleği V6 olarak yenilendi.



## Güncelleme – 24.12.2026
- Ufuk tepeleri oynanabilir alanın dışına taşındı; kuzey/güney görüşü açıldı.
- Ana çiftliğe gölet, dere kıvrımı, sazlık, kıyı taşları ve balık tutulabilen iskele eklendi.
- Görevler için tamamlandı durumu, günlük ödül ve doğru hayvan besleme/odun sayacı eklendi.
- Kümes ve ahır tabanları genişletildi; hayvanlar daha düzenli aralıklarla yerleştiriliyor.
- Tavuk modeline kanat katmanları, kuyruk tüyleri, ibik, sakal ve ayak detayları eklendi.
- Yol üzerinde yürüme hızı artırıldı; inşa edilen köprüler geçiş, korkuluklar bariyer işlevi görüyor.
- Kayıt merkezi, elle düzenlenmiş oyun verisini geri yüklemeye yarayan metin içe aktarma özelliğinden arındırıldı. Yerel kayıt otomatik sürer; cihazlar arası güvenli kayıt için sunucu tarafı kimlik doğrulama ve veritabanı gerekir.
