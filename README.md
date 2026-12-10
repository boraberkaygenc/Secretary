# Secretary

Hukuk bürosu belgelerini dosya adından tanıyıp isimlendiren ve klasörleyen tek sayfalık araç.

**Kural:** `[Büro adı, isteğe bağlı] - [belge no] - [v.1.0] [Müvekkil] - [Belge adı] - [AAGGYY]`. Tarih, belgenin yüklendiği gündür (ay gün yıl: 120926 = 9 Aralık 2026); Ayarlar'dan değiştirilebilir. Örnek: `78954 - v.1.0 Örnek Holding - Hisse Devir Sözleşmesi - 120926.docx`

**Sürüm:** bizim taslaklar v.1.0, v.2.0…; karşı tarafın markup'ı v.1.1.

**Klasör:** `Müvekkil\Matter\`. Matter dosya adına yazılmaz; uygulamada her belge Müvekkil › Matter › Belge adı sırasıyla gösterilir. Belge adı belge tipinden önerilir, istenirse değiştirilir.

## Uygulama olarak yükleme
Chrome ya da Edge'de sağ üstteki **Uygulamayı yükle** düğmesi (veya Ayarlar › Uygulama olarak kullan) Secretary'yi ayrı bir uygulama olarak yükler. Açılan pencerenin görev çubuğundaki simgesine sağ tıklayıp **Görev çubuğuna sabitle** seçilir (Mac'te Dock › Seçenekler › Dock'ta Tut). Sayfa çevrimdışıyken de açılır.

## Müvekkil önce gelir
Secretary belgeleri yalnızca **kayıtlı müvekkillerle** eşleştirir; dosya adından ya da içerikten kendiliğinden yeni müvekkil üretmez. Önce müvekkilleri kaydet (Yükle ve dosyala ekranındaki "Önce müvekkil kaydı" ya da Müvekkiller sayfası), sonra belgeleri bırak: belge adında ya da içeriğinde geçen kayıtlı müvekkil (diğer adları dahil) otomatik seçilir. Kayıtlı olmayan bir ad yazılırsa kaydetmeden önce "Müvekkil olarak kaydet" onayı istenir.

## Otomatik tamamlama ve rozetler
Müvekkil, matter, belge tipi ve belge adı alanlarında yazmaya başlayınca kayıtlı değerler önerilir (↑/↓ ile seç, Enter ya da Tab ile tamamla). Her müvekkilin baş harflerinden renkli bir rozeti, her matter'ın aynı renkte bir etiketi vardır; listelerde, aramada ve inceleme ekranında görünür.

## Dosya yönetimi
- Belge listelerinde kutucukla seçip **Taşı…**, **İndir (zip)** ve **Sil** toplu işlemleri yapılır.
- Bir belgeyi (ya da seçili belgeleri) müvekkil sayfasında soldaki bir matter'ın üstüne sürüklemek onları o matter'a taşır; dosyalar diskte de taşınır ve yeniden adlandırılır.
- Bilgisayardan dosyaları bir matter'ın üstüne bırakmak, o müvekkil ve matter seçili olarak dosyalamayı başlatır.

## Kullanım
1. Sayfayı Chrome veya Edge'de açın: https://boraberkaygenc.github.io/Secretary/
2. İlk açılışta büro adı sorulur; boş bırakılabilir, Ayarlar'dan değişir.
3. **Kayıt klasörünü seçin.** Müvekkil ve matter klasörleri bunun içinde açılır; arşiv kaydı
   `_secretary-kayit.json` olarak bu klasöre yazılır. Tarayıcı klasörü hatırlar.
4. Belgeleri bırakın. Uygulama PDF, DOCX, TXT, e-posta (.eml/.msg) ve görüntü belgelerinin içini okur: başlıktan belge türünü,
   taraflardan müvekkili, metinden tarihi bulur. Bulamazsa türü sizin yazmanızı ister.
   Her belge için onay ekranı açılır: müvekkil, belge tipi, matter adı.
5. "Onayla ve kaydet" belgeyi yeni adıyla doğru klasöre kopyalar.

## Numara mantığı
Her belgeye büro genelinde tek, sıralı bir numara verilir (ör. `78954`). Numarada müvekkil ya da matter parçası yoktur. Başlangıç numarası Ayarlar'dan verilir.

## Müvekkil kartı ve arama
- **Müvekkiller** sekmesi kart görünümüdür. Karta basınca müvekkil sayfası açılır: diğer adları, istatistikler, matter listesi ve belgeler. Matter'a basınca o matter'ın belgeleri listelenir; kayıtlı belge "İndir" ile, kaydedildiği adla indirilir (Chrome/Edge kaydetme penceresini o adla açar). Yanlış açılmış bir müvekkil "Birleştir" ile doğrusuna taşınır.
- **Tanıma:** Daha önce kaydedilmiş bir müvekkil, dosya adında ya da içerikte ek, büyük-küçük harf, Türkçe karakter ve şirket türü (A.Ş., Ltd. Şti.) farkıyla geçse de tanınır; önüne eklenmiş kelimeler ("AKA ..." gibi) yeni müvekkil üretmez. Onay ekranında düzeltilen ad müvekkilin diğer adı olarak öğrenilir. Matter, dosya adı ve içerikteki kelimelerle müvekkilin mevcut matter'larına eşlenir.
- **Arşiv araması** kural tabanlıdır: kayıtlı müvekkil, belge türü (`spa`, `nda`), belge no, sürüm (`v2`), uzantı, ay-yıl (`kasım 2026`) ve göreli tarih (`bu ay`, `son 30 gün`) kendiliğinden anlaşılır. `müvekkil:`, `matter:`, `tür:`, `taraf:`, `tarih:`, `önce:`, `sonra:` alanları, `"tam ifade"` ve `-hariç` desteklenir. İçerik, taraflar ve eski dosya adı da aranır; ek ve küçük yazım hataları tolere edilir. Üst çubuktaki arama kutusu her yerden çalışır (`/` tuşu).
- **Dil:** Üst çubuktaki EN/TR düğmesi ya da Ayarlar → Dil ile arayüz İngilizceye geçer.

## Düzenleme ve eski kayıtlar
- Belge satırındaki **Düzenle** ile müvekkil, matter, belge türü, versiyon ve tarih değiştirilir; dosya yeni adına ve klasörüne taşınır.
- Belge satırındaki **Sil** (ya da düzenleme penceresindeki **Belgeyi sil**) onay sorduktan sonra kaydı ve kayıt klasöründeki dosyayı siler; boşalan klasörler de kaldırılır. Silinen belgenin numarası yeniden kullanılmaz.
- Matter seçiliyken **Matter'ı sil**, onay sorduktan sonra matter'ı ve içindeki bütün belgeleri (dosyalarıyla birlikte) siler.
- Müvekkil sayfasındaki **Müvekkili düzenle** adı değiştirir (eski ad diğer adlara eklenir); başka bir müvekkilin adı yazılırsa ikisi birleşir. **Matter'ı düzenle** matter'ın adını, müvekkilini ve proje durumunu değiştirir. İki durumda da bütün belgeler yeniden adlandırılır.
- Eski biçimdeki kayıtlar (noktalı numara, eski klasör adları, eski büro öneki) dosyalama klasörü açılınca kendiliğinden yeni biçime çevrilir. Eski numara "eski no" olarak saklanır ve aramada bulunur. Büro adı ya da "tür adda" ayarı değişince de adlar güncellenir.

## Okuma ve kontroller
- **OCR:** Metni olmayan (taranmış) PDF'lerin ilk iki sayfası ve JPG/PNG görüntüler Tesseract ile Türkçe+İngilizce okunur. İlk kullanımda dil verisi yüklenir, sonra tarayıcı önbelleğinden gelir.
- **E-posta:** .eml ve Outlook .msg dosyalarının konusu, göndereni ve tarihi okunur; ekleri listeye ayrı belge olarak eklenir. E-posta onaylanınca ekleri aynı müvekkil ve matter'a önerilir. İmza logoları atlanır.
- **Mükerrer uyarısı:** Her belgenin parmak izi (SHA-256) deftere yazılır. Aynı dosya tekrar gelirse eski numarası gösterilir ve tek tuşla atlanır.
- **Otomatik sürüm:** Aynı matter'da aynı türde belge varsa sürüm kendiliğinden ilerler: bizim taslak v.2.0, karşı taraf markup'ı v.1.1. Dosya adında sürüm yazıyorsa o kullanılır; elle de değişir.

## Özet, temalar, yazı tipleri
- **Özet** sekmesi açılış ekranıdır: bugün/hafta/ay sayıları, son 12 hafta, müvekkile ve türe göre dağılım, en hareketli matter'lar.
- **Ayarlar → Görünüm**: Exec, Grafit, Zümrüt, Kâğıt, Bordo temaları; gövde, başlık ve rakam yazı tipleri; yazı boyutu; açılış ekranı aç/kapa.

## Üçüncü taraf
`lib/` içinde pdf.js (Apache-2.0), JSZip (MIT), Tesseract.js ve dil verileri (Apache-2.0), msgreader (Apache-2.0, iconv-lite MIT) yerel kopyaları vardır; belgeler hiçbir sunucuya gönderilmez.
