# Secretary

Hukuk bürosu belgelerini dosya adından tanıyıp isimlendiren ve klasörleyen tek sayfalık araç.

**Kural (varsayılan):** `[Büro] #UDN [v.x.y.] Müvekkil-Belge adı-AAGGYY`. Örnek: `Örnek Hukuk #78974 [v.2.0.] Örnek Holding-Attorney's Letter on Status of Investigation-121126.docx`. UDN (unique document number) büro genelinde tek, sıralı numaradır ve `#` ile yazılır. Tarih, belgenin yüklendiği gündür (ay gün yıl: 121126 = 11 Aralık 2026); Ayarlar'dan değiştirilebilir.

**Biçimi değiştirme:** Ayarlar › Genel › **Dosya adı biçimi**. Hazır biçimler (boşluklu, hep tire, matter ile) seçilebilir ya da şablon elle yazılır. Alanlar: `{Büro}` `{No}` `{Sürüm}` `{Yön}` `{Müvekkil}` `{Matter}` `{Belge}` `{Tarih}`; boş kalan alan (ör. büro adı yoksa) ayırıcısıyla birlikte düşer, `{No}` zorunludur. **Uygula** dendiğinde kayıtlı bütün belgeler yeni biçime göre yeniden adlandırılır; numaralar değişmez.

**Belge adı:** varsayılan olarak tür (alt tür) - karşı taraf - durum (Taslak / Markup / Son hali / İmzalı / Sunum nüshası) birleşimidir: `Hisse Devir Sözleşmesi-Yeni Yatırım-Taslak`. Ayarlar'dan yalnızca türe çevrilebilir. E-postalarda tür ve konu yazılır.

**Sürüm:** yeni belge eklendiğinde sürüm kendiliğinden bir ilerler (v.1.0 → v.2.0). Onay ekranındaki **sürüm listesinden** sonraki sürüm, ara sürüm (v.1.1) ya da daha ileri bir sürüm seçilebilir; **Elle yaz…** ile istenen sürüm yazılır.

**Yön (isteğe bağlı):** adın sonuna `[RCV]` (müvekkilden ya da karşı taraftan geldi), `[SNT]` (bürodan gönderildi) veya `[SBM]` (resmi makama / mahkemeye sunuldu) eklenir: `#78974 [v.2.0.] Örnek Holding-Attorney's Letter-121126 [RCV].docx`. Seçilmezse adda hiç görünmez. Onay ekranında **varsayılan olarak boştur; sen seçersin**. Dosya adında RCV/SNT/SBM geçiyorsa, e-postanın gelen/giden kutusundan, belge karşı tarafın markup'ıysa (RCV), sunum nüshasıysa (SBM) ya da Gemini öneriyorsa alanın altında tek tıkla uygulanan bir **Öneri** çipi çıkar; kayıtlı belgede Düzenle'den değiştirilir. Şablonda `{Yön}` yoksa adın sonuna eklenir; başka bir yere koymak için şablona `{Yön}` yazılır. Eski `[RVC]` etiketli kayıtlar açılışta `[RCV]` olarak yeniden adlandırılır.

**Mevcut belgeye yeni sürüm:** kayıtlı bir belgenin yeni sürümü ya da PDF'i üç yoldan aynı UDN altına kaydedilir:
- **Yükle ve dosyala › ⤴ Mevcut belgeye yeni sürüm:** belge UDN'inden (`#78954`) ya da adından seçilir, ardından dosya seçilir.
- Belge satırındaki ve önizlemedeki **Yeni sürüm** düğmesi aynı pencereyi o belge seçili olarak açar.
- Yüklenen dosyanın adında kayıtlı bir UDN varsa (`#78954 [v.3.0.] …`, `78954 kira son.docx`) belge kendiliğinden ona bağlanır. Adda sürüm yazıyorsa o sürüm kullanılır.

Onay ekranının üstündeki **Mevcut belgenin yeni sürümü** kutusu bağlantıyı gösterir (mevcut sürümler ve biçimleriyle); buradan başka bir belgeye bağlanır ya da **Bağlantıyı kaldır** denir. Müvekkil, matter, tip ve belge adı kayıtlı belgeden alınır. Sürüm kendiliğinden bir ilerler (v.2.0 → v.3.0). Yüklenen dosya PDF ise ve son sürümün PDF'i yoksa **aynı sürümün PDF biçimi** önerilir (`#78954 [v.2.0.] ….pdf`); sürüm listesinden değiştirilebilir. Aynı numara, sürüm, biçim ve nüsha (redline/clean) iki kez kaydedilemez; aynı sürümün Word ve PDF hâli, redline ve clean nüshası yan yana durabilir.

**Redline / Clean:** onay ekranındaki **Nüsha** alanında belge **Redline** (değişiklikleri işaretli) ya da **Clean** (temiz nüsha) olarak işaretlenir. Dosya adında `redline`, `compare`, `blackline`, `track changes`, `karşılaştırmalı` geçiyorsa Redline; `clean`, `temiz` geçiyorsa Clean **önerilir** (alan varsayılan olarak boştur; öneri çipine basınca seçilir). İşaret dosya adına belge adından sonra eklenir (`… Kira Sözleşmesi (Redline)-121526.docx`), listelerde ve önizlemede rozet olarak görünür, Arama'da **Redline / Clean** filtresi vardır, **Düzenle** ile değiştirilir. Aynı sürümün redline ve clean nüshası aynı UDN ve sürümle yan yana kaydedilebilir: mevcut belgeye yeni sürüm eklerken son sürümün diğer nüshası yüklenirse aynı sürüm önerilir.

**Genel kurul seti:** onay ekranında **Nüsha** alanının altındaki **Genel kurul seti** kutusu işaretlenince belge bir genel kurul setine girer ve **Sıra** numarası alır (1, 2, 3…). Numara dosya adının en başına, büro adından önce yazılır: `1. [Büro] #78954 [v.1.0.] Örnek Holding-Genel Kurul Kararı (Olağan)-122926.docx`. **Seti oluştur: hepsini sırayla numarala** düğmesi yüklenen bütün belgeleri listedeki sırayla 1'den başlayarak numaralar; bir belge işaretlendikten sonra aynı yüklemedeki diğer belgeler de sıradaki numarayla gelir. Sıra her belgede elle değiştirilir. Setteki her belge ayrı belge (yeni UDN) olarak kaydedilir; bilerek mevcut bir belgeye yeni sürüm olarak bağlananlar hariç. Önerilen sıra ipucu olarak gösterilir (yönetim kurulu kararı / çağrı, gündem, hazır bulunanlar listesi, vekaletnameler, toplantı tutanağı…). Kayıtlı belgelerde **GK 1** rozeti görünür; sıra **Düzenle** penceresindeki **Genel kurul seti · sıra** alanından değiştirilir ya da boşaltılarak setten çıkarılır (dosya yeniden adlandırılır). Genel Kurul Kararı tipi artık "hazır bulunanlar listesi", "hazirun cetveli" ve "toplantı tutanağı" geçen belgeleri de tanır.

**GA paketi oluştur (genel kurul paketi):** Belgeler sekmesinde **Belge ekle** yanındaki **GA paketi oluştur** sekmesi. Müvekkil (ve istersen matter) seçilir, sonra belgeler iki yoldan eklenir: **Dosyalanmış belgelerden seç** (kayıtlı belgeler aranır, her belgenin son sürümü listelenir; tek tek ya da **Görünenlerin hepsini ekle** ile) veya **Bilgisayardan seç** (dosya seç ya da sürükle bırak). Eklenen belgeler sağdaki **GA paketi** panelinde alt alta 1, 2, 3… diye numaralı dizilir; sıra oklarla ya da sürükleyerek değiştirilir, × ile çıkarılır. **Numaraları uygula**: kayıtlı belgeler `1. [Büro] #78954 …` biçiminde yeniden adlandırılır ve GK rozeti alır; bilgisayardan seçilenler sıra numarası dolu olarak onay ekranına gelir ve setin parçası olarak dosyalanır. **ZIP olarak indir**: kayıtlara dokunmadan numaralı kopyaları tek ZIP'te indirir.

**Alt madde numaraları (4.1, 4.2):** setteki numara alt maddeli olabilir. GA paketi panelinde bir belgenin → düğmesi onu alt madde yapar; ayrıca 4 numaralı bir belge açmak gerekmez: 3'ten sonra doğrudan 4.1 gelir, sonraki alt madde 4.2 olur. ← tekrar ana madde yapar. Numara rozetine tıklayıp numara elle yazılabilir (ör. 4.1); sonraki belgeler oradan devam eder; **Başlangıç no** ile set 1 yerine örneğin 4'ten başlar. Numaralar sıra değiştikçe kendiliğinden yeniden hesaplanır. Onay ekranında **Sıra** kutusuna doğrudan `4.1` (ya da `4,1`) yazılabilir; **↳ alt madde** alt madde numarası verir (3'ten sonra 4.1, 4.1'den sonra 4.2; 4 açmak gerekmez), **ana madde** sıradaki ana numarayı verir (4.2 → 5). Alt maddeden sonra gelen belge alt maddeye devam eder (4.2'den sonra 4.3). Dosya adı `4.1. [Büro] #78954 …` biçiminde başlar; Düzenle penceresinde de aynı biçim kullanılır.

**Sunum nüshası:** "submission copy" / "sunum nüshası" geçen belgeler ayrı bir belge değil, aynı belgenin (aynı UDN) bir sürümü olarak kaydedilir; durum olarak "Sunum nüshası" yazılır.

**Klasör:** `Müvekkil\Matter\`. Matter dosya adına yazılmaz; uygulamada her belge Müvekkil › Matter › Belge adı sırasıyla gösterilir. Belge adı belge tipinden önerilir, istenirse değiştirilir.

## Belge tipleri
Üç düzey: **Kategori › Tip › Alt tür** (yalnızca kategori zorunlu). Kategoriler: Sözleşme, Şirket Belgeleri, Dava ve İhtilaf, Görüş ve Rapor, Yazışma, Uyum, Diğer. Her tipin Türkçe ve İngilizce adı vardır; dosya adına arayüz dilindeki ad yazılır. Ayrıca bir **rol** (Alıcı tarafı, Satıcı tarafı, Kredi veren…) seçilebilir. Onay ekranında tipler tıklanabilir çiplerdir. Ayarlar › Belge tipleri'nde tip eklenir, yeniden adlandırılır, birleştirilir, kategorisi, anahtar kelimeleri, alt türleri ve rolleri değiştirilir.

## Kayıtlar
**Kayıtlar** sekmesi müvekkil ve matter kayıt kartıdır. Müvekkil: kısa ad (klasör ve dosya adında), ticari unvan, rozet kodu, diğer adlar, MERSİS no, vergi no, ticaret sicil no, e-posta alan adı, grup şirketleri. Belgede MERSİS ya da vergi no geçerse müvekkil kesin eşleşir; grup şirketlerinden biri geçerse ana müvekkil seçilir; e-postanın gönderen ya da alıcı alan adı müvekkilin alan adıysa o müvekkil seçilir. Matter: kod, durum (Açık / Beklemede / Kapandı), açılış tarihi, karşı taraflar. Kapanan matter öneri listelerine girmez; istenirse **Arşive taşı** ile belgeleri `Müvekkil\_Kapananlar\Matter` altına taşınır.

## Yükleme
- Dosya, klasör ya da e-postayı sayfanın **her yerine** bırakabilirsin; müvekkil ya da matter sayfasındayken bırakılanlar oraya dosyalanır. **Ctrl+V** ile panodaki dosya ya da ekran görüntüsü eklenir.
- Belgeler üçer üçer paralel okunur; okunan metin tarayıcıda parmak izine göre saklanır, aynı dosya ikinci kez okunmaz. Oturum tablosunda her belge **Sırada → Okunuyor → Hazır / Kontrol et** aşamalarını gösterir; okuma durdurulabilir.
- **Hazırları onayla** emin olunan belgeleri tek seferde kaydeder. **Tablo** görünümü bütün belgeleri tek ekranda düzenlenebilir satırlar olarak gösterir: hücreyi değiştir, seçili satırlara **aşağı kopyala**, **Seçilileri onayla**.
- Kayıttan sonra **Geri al** bildirimi 30 saniye açık kalır.
- **Birden fazla klasör:** **Klasörden al** ile bir klasör seçilir, **+ Klasör ekle** ile istenen kadar klasör daha eklenir (her biri belge sayısıyla listelenir, × ile çıkarılır), **Hepsini içeri al** ile tek kuyrukta işlenir. Birden fazla klasör de sürükleyip bırakılabilir.
- **Klasörden al** ile gelen klasör yapısından müvekkil ve matter çıkarılır (`Örnek Holding\Proje Atlas\...`). **Klasör tasnifi** tablosunda her klasöre bir kez müvekkil/matter verilir, altındaki bütün belgeler onu alır; tanınmayan klasör adı tek tuşla müvekkil olarak kaydedilir. Böylece mevcut arşiv toplu içe alınır.
- **E-postalar:** .eml ve .msg dosyaları toplu bırakılabilir. E-posta içindeki e-postalar ve ekleri de açılır, aynı ek birden çok e-postada varsa bir kez alınır, imza görselleri atlanır. E-postanın ekleri e-postanın müvekkil ve matter'ına önerilir; aynı konudaki yanıtlar sürüm olarak ilerler.
- **UDN'i belgeye yaz:** isteğe bağlı olarak (varsayılan kapalı) Word belgesinin sol alt alt bilgisine `#78954` yazılır. Ayarlar'dan ya da onay ekranında belge bazında açılır; kayıtlı .docx için önizlemeden de yazılabilir.

## Correspondence Monitor
**Correspondence** sekmesinde e-postaların biriktiği iki klasör tanımlanır: **Gelen** ve **Giden**. Secretary açıkken dakikada bir (ve sekmeye her dönüşte) bakar; yeni e-posta ya da belge düşünce üstte **“N yeni yazışma · Dosyalayalım mı?”** çubuğu çıkar, sekmede sayı rozeti görünür, izin verilirse masaüstü bildirimi gelir.

- Liste: yön, tarih, kimden/kime, konu, ekler ve müvekkil önerisi (e-posta alan adından ya da konu/metinde geçen müvekkil adından).
- **Dosyala** / **Hepsini dosyala** / seçilenleri dosyala: onay ekranı açılır; gelenler için `[RCV]`, gidenler için `[SNT]` yönü önerilir. E-posta ve ekleri ayrı belge olarak kaydedilir.
- **Yalnızca ekleri dosyala** işaretliyse e-postanın kendisi kaydedilmez, yalnızca ekleri dosyalanır; eki olmayan e-posta kendisi olarak dosyalanır.
- Dosyalanan özgün dosya o klasörün `_islendi` alt klasörüne taşınır. **Yoksay** listeden düşürür, **Geri al** geri getirir.
- Sekmeler: Yeni, Kuyrukta, Dosyalandı, Yoksayıldı. Durum tarayıcıda saklanır; yenilemede kaybolmaz.

Outlook'tan otomatik kayıt (klasik Outlook makrosu): Outlook her yeni e-postayı ve gönderilen her e-postayı ekleriyle birlikte `.msg` olarak iki klasöre kaydeder, Secretary buradan çeker. Klasik masaüstü Outlook gerekir (Yeni Outlook'ta makro yoktur) ve Outlook açıkken çalışır.
1. `C:\Secretary\Gelen`, `C:\Secretary\Giden` ve (takvim için) `C:\Secretary\Takvim` klasörlerini oluştur.
2. Outlook › Dosya › Seçenekler › Güven Merkezi › Güven Merkezi Ayarları › Makro Ayarları › **Tüm makrolar için bildirim**.
3. **Alt + F11** › Project1 › Microsoft Outlook Objects › **ThisOutlookSession**. Correspondence sekmesindeki makro kodunu **Kopyala** ile alıp yapıştır, Ctrl + S. Önceden eski makroyu kurduysan kodun tamamını yenisiyle değiştir (tek kod hem e-postaları hem takvimi kaydeder).
4. Outlook'u yeniden aç, makroları etkinleştir, kendine deneme e-postası at.
5. Correspondence sekmesinde Gelen için `C:\Secretary\Gelen`, Giden için `C:\Secretary\Giden` klasörünü seç.

## Word eklentisi
Secretary, Word'ün içinde görev bölmesi olarak da çalışır: Giriş sekmesindeki **Secretary › Dosyala** düğmesi bölmeyi açar, **Bu belgeyi dosyala** açık belgeyi Word'den alır ve normal onay ekranına gönderir (müvekkil, matter, tip, sürüm ve yön tanıma; UDN; ad kuralı aynıdır). Onaydan sonra belge kayıt klasöründe `Müvekkil\Matter\` altına yeni adıyla yazılır. İstenirse **UDN'i açık belgeye yaz** ile numara açık belgenin alt bilgisine eklenir, **Yeni adı kopyala** ile ad panoya alınır.

**Kurulum (bir kez):** eklenti tanımı [`office/manifest.xml`](office/manifest.xml) dosyasıdır.
- *Büro geneli (önerilen):* Microsoft 365 yönetim merkezi › Ayarlar › Tümleşik uygulamalar › **Özel uygulama yükle** › `manifest.xml`. Eklenti, seçilen kullanıcıların Word'ünde kendiliğinden görünür.
- *Tek bilgisayar, Windows:* `manifest.xml` dosyasını bir ağ paylaşım klasörüne koyun; Word › Dosya › Seçenekler › Güven Merkezi › Güven Merkezi Ayarları › **Güvenilen Eklenti Katalogları**'na bu klasörün yolunu ekleyip "Menüde göster"i işaretleyin; Word'ü yeniden başlatın; Ekle › Eklentilerim › **Paylaşılan Klasör** › Secretary.
- *Mac:* `manifest.xml` dosyasını `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/` klasörüne kopyalayıp Word'ü yeniden başlatın; Ekle › Eklentilerim.

**Sınırlar:** Eklentide kayıt klasörü bir kez seçilir (Word, tarayıcıdan ayrı bir depolama kullanır). Klasöre doğrudan yazma Windows'taki masaüstü Word'de çalışır; Mac'te ve Word Online'da tarayıcı motoru klasöre yazmaya izin vermediğinden kayıt oluşturulur, belge Dosya › Farklı Kaydet ile kopyalanan yeni adla kaydedilir. Kaydedilen dosya bir kopyadır; düzenlemeye devam edilecekse kayıt klasöründeki dosya açılır.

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

## Matter tipi ve matter kodu
- Her matter'a bir kez, değişmeyen sistematik bir **matter kodu** verilir: `MÜVEKKİL KODU-YIL-SIRA`, ör. `OH-26-001` (Örnek Holding'in 2026'da açılan ilk matter'ı). Müvekkil kodu Kayıtlar'daki rozet kodundan (yoksa baş harflerden) alınır. Eski matter'lara ilk açılışta, açılış sırasına göre kod verilir. Kod matter kartlarında, matter sayfasında ve Kayıtlar'da görünür; aramada ve Ctrl+K'da kodla bulunur.
- **Matter tipleri:** Acquisition, Divestment / Sale, Merger, Joint Venture, Private Equity / Venture Capital, Corporate Restructuring, Merger Control Filing, Competition Investigation, Competition Compliance / Advisory, Retainer, Corporate Advisory / Governance, Capital Markets (IPO / Bonds), Bank Loan, Acquisition Finance, Refinancing, Project Finance, Debt Restructuring, Insolvency / Concordat, Government Investigation, Anti-Bribery / AML Compliance, Regulatory / Licensing, Foreign Investment, Data Protection (KVKK / GDPR), Employment, Real Estate, Energy / Infrastructure, Litigation, Arbitration, Due Diligence, Other. Tip, matter adından ve belge türlerinden tahmin edilir; matter düzenleme penceresinden ya da Kayıtlar'dan değiştirilir.
- **Tipleri düzenleme:** Ayarlar › **Matter tipleri**'nde tip eklenir, İngilizce/Türkçe adı ve tahmin için anahtar kelimeleri değiştirilir, sırası değiştirilir ya da silinir (silinen tipteki matter'ların tipi boşalır; silinen varsayılanlar geri eklenebilir). Matter tipi seçilen her listede **+ Yeni tip…** ile oradan da yeni tip eklenir. Tipler kayıt dosyasında tutulur, bütün bilgisayarlarda aynı görünür. Aramada "Matter tipi" filtresi vardır.
- **Özet** sekmesinin üstünde **+ Yeni müvekkil** ve **+ Yeni matter** sekmeleri vardır: müvekkil (ad, diğer adları, kod) ve matter (müvekkil, ad, tip, karşı taraflar, proje) belge yüklemeden oluşturulur.

## Numara mantığı
Her **belgeye** büro genelinde tek, sıralı bir numara (UDN) verilir (ör. `#78954`); numarada müvekkil ya da matter parçası yoktur. **Aynı belgenin bütün sürümleri aynı UDN'i taşır**, sürümü yalnızca `[v.x.y.]` ayırır: `#78954 [v.1.0.] …`, `#78954 [v.1.1.] …`, `#78954 [v.2.0.] …`. Aynı müvekkil ve matter'da aynı tipte (karşı taraf da aynıysa) bir belge varsa yeni dosya onun sonraki sürümü sayılır ve numarası korunur. Gerçekten ayrı bir belgeyse onay ekranında **Ayrı belge (yeni UDN)** işaretlenir. Aynı numara, sürüm ve biçim (uzantı) iki kez kaydedilemez. Önceden farklı numaralarla kaydedilmiş sürümler Klasör › **Sağlık kontrolü**'nde listelenir; **Düzelt** ile ilk sürümün numarasında birleştirilir, eski numaralar aramada bulunmaya devam eder. Başlangıç numarası Ayarlar'dan verilir.

## Müvekkil kartı ve arama
- **Müvekkiller** sekmesi kart görünümüdür. Üstte arama (müvekkil, diğer adları, alt müvekkil ya da matter adıyla), **Tümü / Son 90 gün / Internal** filtresi, sıralama (son kayıt, A–Z, belge sayısı) ve **+ Yeni müvekkil** düğmesi vardır. Her kartta müvekkilin son çalışılan açık matter'ları çip olarak görünür (çipe basınca matter açılır) ve **Belge yükle** ile o müvekkile doğrudan belge yüklenir (onay ekranında müvekkil hazır gelir).
- **Müvekkil sayfası:** başlıkta öne çıkan işlemler **Belge yükle** (matter seçiliyse o matter'a), **+ Yeni matter** (ad, tip, karşı taraflar, proje; matter artık belge yüklemeden de açılır), **Bu müvekkilde ara** ve **Kayıt kartı**; birleştirme, ana müvekkil altına taşıma, düzenleme, Internal işareti ve silme **Diğer ▾** menüsündedir. Matter kartlarının üstünde **matter araması** ve **Tümü / Açık / Kapanan** filtresi, sonunda **+ Yeni matter** kartı vardır.
- Karta basınca müvekkil sayfası açılır: diğer adları, istatistikler ve **matter kartları** (belge ve sürüm sayısı, son kayıt, durum). Belgeler, bir matter seçilince listelenir; kayıtlı belge "İndir" ile, kaydedildiği adla indirilir (Chrome/Edge kaydetme penceresini o adla açar). Yanlış açılmış bir müvekkil "Birleştir" ile doğrusuna taşınır.
- **Matter sayfası:** belgeler varsayılan olarak **türlerine göre yan yana sütunlarda** görünür (Vekaletname, Dilekçe, Sözleşme…). Her kartta UDN, sürüm, yön, alt müvekkil ve tarih vardır; karta basınca önizleme açılır. **Liste** düğmesi eski tablo görünümüne döner.
- **Internal müvekkil:** büronun kendi belgeleri ya da kişisel kayıtlar için açılan müvekkiller **Internal** olarak işaretlenir (Özet'te yeni müvekkil oluştururken kutucukla ya da müvekkil sayfasında / düzenleme penceresinde). Listede en sonda ve **INTERNAL** etiketiyle görünürler; dosyalama ve numaralama normal müvekkil gibidir.
- **Alt müvekkil:** Alt müvekkiller müvekkil listelerinde ve seçim kutularında ayrı müvekkil olarak görünmez; ana müvekkilin altında yer alır. Alt müvekkilin adı yazıldığında ana müvekkil önerilir ve belge alt müvekkille işaretlenir.
  Toplu dava ya da birden çok kişinin aynı dosyada olduğu işler için bir müvekkilin altına alt müvekkiller açılır.
  - Müvekkil sayfasındaki **Alt müvekkiller** satırından yeni alt müvekkil eklenir. Kayıtlı bir müvekkil de **Ana müvekkil altına taşı…** ile belgeleriyle birlikte taşınır; istenirse bütün belgeleri ana müvekkilin bir matter'ına bağlanır.
  - Alt müvekkilin belgeleri ana müvekkilin klasöründe ve matter'larında durur; dosya adında `Ana Müvekkil (Alt Müvekkil)` yazar. Her alt müvekkilin belgesi ayrı numara alır.
  - Onay ekranında alt müvekkil adı geçerse ana müvekkil ve alt müvekkil kendiliğinden seçilir; **Alt müvekkil** listesinden değiştirilebilir. Aramada **Alt müvekkil** filtresi vardır.
  - **Alt müvekkilini ayır** belgeleri müvekkilin kendi klasörüne geri taşır.
  - Kayıtlı bir belge sonradan da alt müvekkile verilir ya da ana müvekkile geri alınır: belgenin **Düzenle** penceresindeki **Alt müvekkil** listesinden (her ana müvekkilde görünür; **＋ Yeni alt müvekkil…** ile oradan yeni alt müvekkil de açılır), seçili belgelerde **Taşı** ile, ya da belgeyi müvekkil sayfasındaki alt müvekkil çipinin üstüne sürükleyerek (**Tümü** çipi = ana müvekkil). Dosya adı buna göre yeniden yazılır.
- **Tanıma:** Daha önce kaydedilmiş bir müvekkil, dosya adında ya da içerikte ek, büyük-küçük harf, Türkçe karakter ve şirket türü (A.Ş., Ltd. Şti.) farkıyla geçse de tanınır; önüne eklenmiş kelimeler ("AKA ..." gibi) yeni müvekkil üretmez. Onay ekranında düzeltilen ad müvekkilin diğer adı olarak öğrenilir. Matter, dosya adı ve içerikteki kelimelerle müvekkilin mevcut matter'larına eşlenir.
- **Arama** ayrı bir sekmedir. Belge no (`#78954`), sürüm (`v2`), uzantı, ay-yıl (`kasım 2026`) ve göreli tarih (`bu ay`, `son 30 gün`) kendiliğinden anlaşılır; `müvekkil:`, `matter:`, `tür:`, `taraf:`, `tarih:`, `önce:`, `sonra:` alanları kesin filtre olarak çalışır. `"tam ifade"`, `-hariç`, `fesih|termination` (ikisinden biri) ve `kira*` (önek) desteklenir.
- **Metin araması:** Yazılan kelime, içeriğinde (tam metin), başlığında, dosya adında, müvekkil/matter/taraf adlarında **birebir geçen her belgeyi** getirir:
  - Büyük-küçük harf ve Türkçe karakter fark etmez (`garanti` = `GARANTİ`); ekli biçimler (`garantisi`, `garantiler`) ve kelimenin içinde geçtiği birleşik yazımlar (`bankagarantisi`) da bulunur.
  - Başlıkta, dosya adında ya da müvekkil/matter adında geçenler üstte, yalnızca metinde geçenler altta gelir; nadir kelimeler sıradan kelimelerden ağır basar, kelimeler yan yana geçiyorsa belge yukarı çıkar. Yazılan kelime bir belge türünün adıysa (ör. `garanti` → Kefalet ve Garanti Sözleşmesi) o türdeki belgeler de en alta eklenir.
  - Her sonucun altında neden çıktığı ve metinde kaç kez geçtiği yazar ("Eşleşme: metin (3 kez), başlık"). **Madde görünümü** kelimenin geçtiği her yeri maddesiyle listeler.
  - Yazım hatası toleransı yalnızca kelime hiçbir belgede yoksa devreye girer ve "yazım toleransı" diye işaretlenir. Bütün kelimeleri içeren belge yoksa en çok kelimeyi içerenler "kısmi eşleşme" olarak gösterilir.
- **Eş anlamlılar (isteğe bağlı):** Varsayılan olarak yalnızca yazılan kelime aranır. Sonuçların üstünde "Eş anlamlılarla N belge daha var (guarantee, kefalet) · Onları da ekle" yazar; ya da başlıktaki **Eş anlamlılar** kutusu işaretlenir. Açıkken Türkçe ve İngilizce hukuk terimleri birlikte aranır (`spa` = `share purchase agreement` = `hisse devir sözleşmesi`, `teminat` = `security`, `rekabet` = `antitrust` …) ve bu yoldan gelen sonuçlar "eş anlamlı: …" diye işaretlenir.
- **Kırılım:** Sonuçlar bir ya da iki boyutta gruplanır: müvekkil, matter, matter tipi, matter durumu, kategori, tür, rol, karşı taraf, yön, durum, yıl, ay, uzantı. Tek boyutta dağılım çubukları, iki boyutta **çapraz tablo** çıkar; bir çubuğa ya da hücreye basınca sonuçlar o kesişime süzülür. Gruplar açılıp kapanır.
- Soldaki **filtre paneli** müvekkil, matter (müvekkiliyle birlikte), matter tipi ve durumu, kategori, tür, rol, karşı taraf, taraflar, yön, durum, sürüm, yıl, uzantı ve tarih aralığı sunar. Sayılar **belge başınadır** (sürümler tek sayılır). Bir değerin yanındaki `−` onu hariç tutar; uzun listelerde arama kutusu vardır; etkin filtreler sonuçların üstünde tek tek kaldırılabilir. Listelerde (matter sayfası ve arama) her belgenin yalnızca **en güncel sürümü** görünür; eski sürümler satırdaki **+N sürüm** düğmesine basınca hemen altında açılır. **Madde görünümü** eşleşen maddeleri başlıklarıyla listeler.
- **UDN ile bul:** Arama sekmesinin solunda, filtrelerin üstünde ayrı bir numara kutusu vardır. Numaranın tamamı ya da bir kısmı yazılır (`78954`, `#7895`); eşleşen belgeler en güncel sürümleri ve sürüm sayılarıyla listelenir, tam eşleşme en üstte gelir. ↑/↓ ile seçilir, Enter ya da tıklama önizlemeyi açar. Ana aramayı ve filtreleri değiştirmez; numara yoksa sıradaki numara gösterilir.
- **Ctrl+K** her yerden hızlı arama penceresini açar (müvekkil, matter, belge; son aramalar). Arşivde ↑/↓ satır seçer, Enter önizler, D indirir, E düzenler, X seçer, Esc kapatır.
- **Önizleme paneli:** belge bilgileri, otomatik çıkarılan **özet** (taraflar, bedel, süre, uygulanacak hukuk, yetki/tahkim, fesih), eşleşen yerler, metin, sürümler, **Buna benzeyenler** (yalnızca içeriği gerçekten benzeyen başka belgeler; her belgede geçen sıradan kelimeler sayılmaz, aynı belgenin sürümleri hariç) ve İndir / Düzenle / Taşı / Klasörde göster / Yolu kopyala.
- **Dil:** Üst çubuktaki EN/TR düğmesi ya da Ayarlar → Dil ile arayüz İngilizceye geçer.

## Düzenleme ve eski kayıtlar
- Belge satırındaki **Düzenle** ile müvekkil, matter, belge türü, versiyon ve tarih değiştirilir; dosya yeni adına ve klasörüne taşınır.
- Belge satırındaki **Sil** (ya da düzenleme penceresindeki **Belgeyi sil**) onay sorduktan sonra kaydı ve kayıt klasöründeki dosyayı siler; boşalan klasörler de kaldırılır. Silinen belgenin numarası yeniden kullanılmaz.
- Matter seçiliyken **Matter'ı sil**, onay sorduktan sonra matter'ı ve içindeki bütün belgeleri (dosyalarıyla birlikte) siler.
- Müvekkil sayfasındaki **Müvekkili düzenle** adı değiştirir (eski ad diğer adlara eklenir); başka bir müvekkilin adı yazılırsa ikisi birleşir. **Matter'ı düzenle** matter'ın adını, müvekkilini ve proje durumunu değiştirir. İki durumda da bütün belgeler yeniden adlandırılır.
- Eski biçimdeki kayıtlar (noktalı numara, eski klasör adları, eski büro öneki) dosyalama klasörü açılınca kendiliğinden yeni biçime çevrilir. Eski numara "eski no" olarak saklanır ve aramada bulunur. Büro adı ya da "tür adda" ayarı değişince de adlar güncellenir.

## Ad anlama ve öğrenme
Onay ekranında her alanın altında alternatif öneriler ve **Neden:** açıklaması gösterilir (MERSİS eşleşti, dosya adında geçiyor, bu matter'da daha önce kullanıldı, ✨ Gemini…). Alakasız öneri çıkmasın diye yalnızca yeterli kanıtı olan öneriler gösterilir: metinde bir kez geçen bir müvekkil adı (ör. alıntı ya da dipnot) müvekkil sayılmaz, müvekkil adı başta geçmeli ya da birden çok kez geçmelidir; tür metinden ancak açık farkla en çok geçen tipse tahmin edilir; mevcut bir matter'la eşleşme yoksa uydurma bir matter adı yazılmaz, alan boş kalır ve müvekkilin açık matter'ları çip olarak sunulur (müvekkilin hiç matter'ı yoksa ilk matter için bir ad önerilir). Bir öneriyi düzelttiğinde Secretary dosya adındaki kalıbı, başlığı ya da kısaltmayı senin seçiminle eşler; aynı kalıp gelince doğrudan o önerilir. Öğrenilenler Ayarlar'da listelenir ve silinebilir. Her belgenin bir **güven** rozeti vardır.

## Onay ekranı ve klasör
- Dosya rozeti (PDF / Word / Excel / E-posta / Görüntü), boyut ve sayfa sayısı; önceki sürüm varsa **karşılaştır** ile paragraf ve kelime düzeyinde fark.
- **Klasör** sekmesi kayıt klasörünü ağaç olarak gezer: kayıtlı dosyalar, Secretary dışından eklenmiş dosyalar (**Dosyala** ile kaydedilir), diskte olmayan kayıtlar; **Yolu kopyala** ve **Klasörde göster**.
- **Sağlık kontrolü** diskte olmayan kayıtları, kayıtsız dosyaları, kurala uymayan adları, aynı numaralı kayıtları, boş matter'ları ve aynı içerikli dosyaları bulur, düzeltme önerir.
- Matter sayfasında belgelerin **zaman tüneli** vardır.

## Belge dili
- Onay ekranında **Belge dili** alanı vardır. Dil belgenin metninden (metin yoksa dosya adından) kendiliğinden tespit edilir: Türkçe, İngilizce, Almanca, Fransızca, İtalyanca, İspanyolca, Felemenkçe, Rusça, Arapça, Çince; iki dilli sözleşmeler `TR-EN` gibi gösterilir. Elle değiştirilebilir.
- Dil arşivde belgenin yanında küçük bir etiketle görünür, **Arama**'da **Dil** filtresi vardır, **Düzenle** penceresinden değiştirilebilir. Eski kayıtların dili de bir kez kendiliğinden doldurulur.

## Okuma ve kontroller
- **OCR:** Metni olmayan (taranmış) PDF'lerin ilk iki sayfası ve JPG/PNG görüntüler Tesseract ile Türkçe+İngilizce okunur. İlk kullanımda dil verisi yüklenir, sonra tarayıcı önbelleğinden gelir.
- **Mükerrer uyarısı:** Her belgenin parmak izi (SHA-256) deftere yazılır. Aynı dosya tekrar gelirse eski numarası gösterilir ve tek tuşla atlanır.
- **Otomatik sürüm:** Aynı matter'da aynı türde belge varsa sürüm kendiliğinden ilerler: bizim taslak v.2.0, karşı taraf markup'ı v.1.1. Dosya adında sürüm yazıyorsa o kullanılır; elle de değişir.

## Özet, temalar, yazı tipleri
- **Özet** (Overview) sekmesi açılış ekranıdır:
  - **+ Yeni müvekkil / + Yeni matter**
  - **Approval desk:** onayını bekleyen her şey: onay ekranında bekleyen belgeler, dosyalanmamış yeni yazışmalar, yarım kalan onaylar, 3 gün içinde deadline'ı olan yazışmalar ve açık yapılacaklar, toplantı görevleri, bugün takvimde kalan etkinlikler.
  - **Son dosyalananlar**
  - **Correspondence desk:** Gelen ve Giden klasörlerine düşen her e-postayı inceler. Giden e-postalar da özetlenir ama doğrudan Tamamlanan'a konur. Her kart şu sırayla okunur:
    - **Yazışma türü:** büro içinden büro içine giden e-posta **Ara taslak**, bürodan dışarıya giden **Müvekkil kopyası**, dışarıdan gelen **Gelen yazışma**. Kimin büro içi olduğu kendi alan adından, Ayarlar'daki büro adından ve giden kutusundaki adresten anlaşılır.
    - **Önceki mesaj:** e-postanın altındaki alıntılanmış önceki mesaj (`From/Kimden … Sent/Gönderildi …` başlığı ya da `… tarihinde … yazdı:` satırı) okunur ve tek cümleye çevrilir: *“10.12.2026 tarihinde Örnek Hukuk tarafından Mavi Enerji’den şu istenmiştir: “…”.”*
    - ***Gönderen*, gönderdiği mesajda şu hususlara değinmiştir:** ardından hususlar madde madde. Sorumluluk reddi, imza ve alıntı ayıklanır. Konuya göre etiket: Toplantı, Duruşma, Ödeme, Sözleşme, Tebligat.
    - **Deadline mevcuttur:** tarih, kalan gün ve deadline'ın geçtiği cümle (2 gün ve altı turuncu, geçmişse kırmızı).
    - **Künye:** konu, gönderim saati (alınma saati farklıysa o da), **Kimden / Kime / CC** ve her kişinin **kurumu**: müvekkil, bizim büro, hukuk bürosu, şirket, kamu ya da bireysel (gmail vb.). Kurum sırasıyla şuradan bulunur: senin düzelttiğin eşleştirme, müvekkilin alan adı ya da adı, kendi büronun alan adı, addaki parantez (`Ad Soyad (Kurum)`), gönderenin imzasındaki kurum satırı, son olarak alan adı (`?` işaretiyle tahmin). Kurum adına tıklayıp düzeltirsin; o alan adından gelen herkes için geçerli olur.
    - **Ekler:** künyenin hemen altında, ekin türüyle (Word, PDF, Excel…); ek yoksa “Ek yok.”
    - **Yapılacaklar:** istek cümleleri kısa görevlere çevrilir (`…iletmenizi rica ederiz` → `… ilet`, `Could you please send…` → `Send…`), her görevin kendi tarihi gösterilir; `Aşağıdaki belgeleri gönderiniz:` + madde listesi her madde için ayrı görev olur; sorular `Yanıtla:` görevi, ekten söz ediliyorsa `Ekleri incele` görevi olur. Elle görev eklenir, gereksiz olan silinir.
    - **Karşı taraftan beklenen:** gönderenin üstlendikleri (`göndereceğiz`, `we will share`).
    - Deadline'ı en yakın olan en üstte durur; bütün maddeler işaretlenince ya da **Tamamlandı** ile kart Tamamlanan'a geçer. Kart üzerinden doğrudan **Dosyala** denebilir; toplantı e-postasında **Toplantı oluştur** katılımcılarla birlikte Treffungmeisterin'de toplantı açar.
  - İnceleme varsayılan olarak tamamen tarayıcıda, kurallarla yapılır; e-posta hiçbir yere gönderilmez (isteğe bağlı Gemini özeti için aşağıya bak). Tarihleri (`16.12.2026`, `15 Ocak 2027`, `22 December`, `7 gün içinde`, `2 hafta içinde`, `within 5 business days`, `yarın`, `Cuma gününe kadar`) ve istek cümlelerini (`rica ederiz`, `göndermeniz gerekiyor`, `please send`, `could you`) tanır; bir yapay zekâ gibi yorum yapmaz.
- **Kayıtlar › İstatistikler:** bugün/hafta/ay sayıları, son 12 hafta, müvekkile ve türe göre dağılım, en hareketli matter'lar, okuma istatistikleri.
- **Ayarlar → Görünüm**: Exec, Grafit, Zümrüt, Kâğıt, Bordo temaları; gövde, başlık ve rakam yazı tipleri; yazı boyutu; açılış ekranı aç/kapa.

## Yapılacaklar
- **Özet › Correspondence desk › Yapılacaklar**: e-postalardan çıkan görevler, toplantı görevleri ve elle eklenenler tek listede, madde madde. **Gecikmiş, Bugün, Yarın, Bu hafta, Daha sonra, Tarihsiz** gruplarına ayrılır; her maddede sorumlu, müvekkil, tarih ve kaynağı (e-posta ya da toplantı) görünür. Uzun cümleler tek satıra kısaltılır, tamamı üzerine gelince görünür.
- Üstteki kutuya “cuma kira sözleşmesini gönder” gibi yazılarak görev eklenir; tarih kendiliğinden anlaşılır.

## Corporate Governance (YK ve GK işleri)

**Corporate Governance** sekmesi şirketlerin yönetim kurulu ve genel kurul işlerini tek yerde toplar. Dört bölümü var:

- **Süreçler ve checklist:** İşlem tipi (olağan / olağanüstü genel kurul, sermaye artırımı, YK üye seçimi, temsil yetkisi / iç yönerge, merkez adresi değişikliği, şube açılışı, Ltd ortaklar genel kurulu, Ltd pay devri, Ltd müdür atama, tasfiyeye giriş), şirket, matter ve toplantı / karar tarihi seçilip süreç başlatılır. İşlem tipine göre koşullar işaretlenir (çağrısız toplantı, bakanlık temsilcisi, YK seçimi, esas sözleşme değişikliği…) ve yalnızca ilgili adımlar listelenir. Her adımda dayanağı (TTK, GKY, Ticaret Sicili Yönetmeliği) ve tarihten hesaplanan son günü görünür; geçenler kırmızı, yaklaşanlar sarıdır. Sekme rozeti gecikmiş adım sayısını gösterir.
- **Kendi kendine işleyen checklist:** Şirketin (ve seçildiyse matter'ın) dosyalanan belgeleri adımlarla eşleştirilir; YK kararı, hazır bulunanlar listesi, tutanak, imza beyannamesi, TTSG ilanı gibi belgeler dosyalandıkça adımlar ⚡ ile kendiliğinden işaretlenir. Son 60 günde YK / GK belgesi dosyalanıp süreci olmayan matter'lar ve Ocak–Mart'ta olağan genel kurul dönemi **Öneriler** olarak gelir.
- **Öğrenme:** Bir adıma elle **Belge bağla** ile belge bağlanırsa o tür belge sonraki süreçlerde aynı adımı kendiliğinden işaretler. Eklenen özel adımlar aynı tipteki yeni süreçlerde "öğrenildi" etiketiyle gelir. İki kez "Gerekmedi" denip hiç yapılmayan adım "genelde gerekmiyor" olur ve yeni süreçlerde atlanır. Kapanan süreçlerden kararla tescil başvurusu arasındaki ortalama gün hesaplanır.
- **Template:** Sicil belgesi türü seçilir (YK çağrı kararı, hazır bulunanlar listesi, genel kurul tutanağı, vekaletname, tescil talep dilekçesi, görev dağılımı kararı, görev kabul beyanı, adres değişikliği, şube açılışı, Ltd pay devri ve onay kararı, müdür atama). Metni okunmuş eski örnekler listelenir (aynı şirketinkiler önce); seçilen örneklerden şirket unvanı, tarih, saat, tutar, T.C. kimlik / vergi / MERSİS / sicil numarası, adres ve taraf adları yer tutucuya çevrilerek template çıkarılır. Birden fazla örnek seçilirse yalnızca bir örnekte geçen satırlar ayrıca listelenir ve tek tıkla çıkarılır. Şirket seçilirse unvan doldurulur. Örnek yoksa yerleşik iskelet açılır. Gemini açıksa **Gemini ile template çıkar** seçili örneklerin metnini Google'a gönderir. Sonuç kopyalanır ya da Word (.docx) indirilir; **Template olarak sakla** ile düzenlenen hâl o tür için öğrenilir ve bir dahaki sefere önce gelir. Checklist adımlarındaki **Template** düğmesi doğrudan ilgili türü açar.
- **YK ve GK belgeleri:** Şirket belgeleri şirket › yıl › GK / YK / sicil diye gruplanır.
- **Sicil rehberi:** Araştırılmış ticaret sicili notları (tescil süresi, olağan GK süresi, çağrı, inceleme, bakanlık temsilcisi, tutanak, YK seçimi, temsil, asgari sermaye ve 31.12.2027 uyum süresi, Ltd pay devri, Ltd müdür), her işlem tipinin adımları ve kaynak bağlantıları. Doğrulanması gereken noktalar "doğrula" etiketiyle işaretlidir; sicil müdürlüklerinin belge listeleri farklı olabilir.

**GA paketleri matter içinde:** Matter sayfasında setteki belgeler varsa **📚 GA paketleri** görünümü çıkar; paketler adına göre gruplanır ve 4, 4.1, 4.2 sırasıyla listelenir. **+ GA paketi oluştur** bağlantısı GA paketi sekmesini o müvekkil ve matter seçili olarak açar. GA paketi panelindeki **Paket adı** (ör. 2026 Olağan Genel Kurul) belgelere kaydedilir.

## E-posta ilgisi (benimle ilgili olmayanlar)
**Ayarlar › Ben · e-posta ilgisi** bölümünde adın ve e-posta adreslerin tanımlanır; boş bırakılırsa adres giden kutusundaki e-postalardan tanınır. Correspondence desk, yapılacaklar, onay masası (Hepsini dosyala dahil) ve News paper yalnızca seninle ilgili e-postaları önerir:
- **İlgili:** sana (Kime) yazılmış, senden giden ya da metinde adın geçen e-postalar.
- **İlgisiz:** bültenler ve toplu gönderimler (noreply / newsletter adresleri, “abonelikten çık” bağlantısı), otomatik bildirimler (otomatik yanıt, ofis dışında, toplantı kabul/ret, teslim edilemedi), sana yazılmamış ya da seni yalnızca bilgi için CC'ye koyan e-postalar. Gemini açıksa belirsiz durumlarda e-postanın seni ilgilendirip ilgilendirmediğine o da karar verir.
- İlgisizler Correspondence desk'te **İlgisiz** sekmesinde nedeniyle listelenir; **Benimle ilgili** ile geri alınır, ilgili görünen bir e-posta da **Benimle ilgili değil** ile gizlenir (↺ kararı otomatiğe bırakır). Filtre aynı bölümden kapatılabilir. E-postalar Correspondence sekmesinden yine elle dosyalanabilir.

## Newspaper
- **Newspaper** sekmesi büronun sabah gazetesidir: **dün** (pazartesi günü hafta sonu dahil) gelen ve gönderilen e-postalar, **cevap verilenler**, **cevap bekleyenler** (kaç gündür beklediğiyle) ve **bugünün gündemi** (takvim, bugüne / geçmişe tarihli görevler, yaklaşan deadline'lar).
- Gazete Correspondence'taki gelen ve giden klasörlerinden beslenir; bir e-postaya cevap verilip verilmediği aynı konudaki giden e-postadan anlaşılır. ‹ › ile önceki günlerin sayısına bakılır.
- Gemini açıksa **Gemini ile editör notu yaz** manşet, kısa özet ve bugünün öncelikli işlerini yazar.

## Bookkeeper (faturalar)
**Bookkeeper** sekmesi büronun müvekkillere kestiği faturaları izler. Faturalar kayıt klasöründeki `_secretary-kayit.json` dosyasında, belgelerle birlikte saklanır.
- **＋ Yeni fatura:** müvekkil (alt müvekkil adı yazılırsa ana müvekkil altında alt müvekkil olarak kaydedilir), matter, fatura no (boşsa `2026-001` biçiminde sıradaki), açıklama, fatura tarihi, vade (varsayılan 30 gün), para birimi (TRY, EUR, USD, GBP, CHF), net tutar, KDV % ve toplam (net ve KDV girilince toplam kendiliğinden hesaplanır). **Gönderildi** ve **Ödendi** tarihleri ve kısmi ödemeler için **ödenen tutar** girilir; **İptal edildi** işaretlenen fatura toplamlara katılmaz.
- **Durumlar:** Açıldı → Gönderildi → Kısmen ödendi / Ödendi. Vadesi geçmiş ve ödenmemiş gönderilmiş fatura **Gecikmiş** olur. Listede **Gönderildi** ve **Ödendi** düğmeleri bugünün tarihiyle tek tıkla işaretler.
- **Finansal verinin çekilmesi:** **Fatura dosyasından oku** ile PDF, Word, Excel, metin ya da e-posta faturası okunur: fatura no, fatura tarihi, vade (`30 gün içinde` dahil), ara toplam / net, KDV oranı, genel toplam, para birimi ve müvekkil (kayıtlı müvekkiller arasından) bulunur; Türkçe (`1.234,56`) ve İngilizce (`1,234.56`) sayı biçimleri anlaşılır. **Kayıtlı belgelerden çek** tipi ya da adı fatura / invoice / proforma / debit note / serbest meslek makbuzu olan dosyalanmış belgeleri aynı şekilde okur ve belgeye bağlar (📄). Okunan faturalar **kontrol et** işaretiyle gelir; açıp kontrol edince kaydedilir. Gemini açıksa **Dosyaları Gemini ile de oku** kutusuyla okuma yapay zekâyla da yapılır (içerik Google'a gönderilir).
- **Otomatik aktarım:** **Fatura** tipiyle (ya da tipi / adı invoice, proforma, serbest meslek makbuzu olan) dosyalanan her belge kaydedildiği anda Bookkeeper'a düşer; müvekkil ve matter dosyalanan kayıttan alınır. Yönü [SNT] ise fatura **Gönderildi** sayılır. Gelen ([RCV]) faturalar aktarılmaz. Önceden dosyalanmış fatura belgeleri Bookkeeper açılınca aktarılır. Bookkeeper'dan silinen fatura bir daha aktarılmaz. Yeni kurulumlarda ve mevcut taksonomilerde **Mali Belgeler › Fatura / Dekont** tipleri eklenir; adında fatura, invoice, e-SMM vb. geçen dosya kendiliğinden Fatura tipine gelir.
- **e-Serbest Meslek Makbuzu ve e-Fatura:** brüt ücret, G.V. stopajı, KDV, KDV tevkifatı, tahsil edilen KDV ve net alınan toplam hem döviz bloğundan hem **TL KARŞILIĞI** bloğundan, kur da belgedeki **Kur Tutarı** satırından okunur.
- **Kırılım:** döviz faturalarında tutarın altında TL karşılığı ve kur görünür; **Kırılım ▾** satırı açar: kalem kalem döviz ve TRY tutarları (brüt ücret, stopaj, KDV, tevkifat, toplam) ve kurun kaynağı: **belgedeki kur** (TL tutarları da belgeden), **AMB referans kuru** (belgede kur yoksa fatura tarihli kur, frankfurter.app) ya da **elle** (düzenleme penceresindeki Kur alanından). TRY toplamları faturanın kendi kuruyla hesaplanır.
- **Özet kutuları:** seçilen dönemde kesilen, gönderilen, tahsil edilen; bugün itibarıyla açık alacak ve gecikmiş tutar. **Gönderilen** ve **Açık alacak** kutularında vergi yükü de görünür: tahsil edilecek KDV (KDV tevkifatı düşülmüş), müvekkilin kestiği G.V. stopajı (varsa) ve vergi hariç (brüt) tutar. Kısmen ödenmiş faturalarda açık kısma düşen pay alınır; dövizli faturalarda belgedeki TL tutarları ya da faturanın kendi kuru kullanılır.
- **Aylara göre grafik:** her ay için kesilen (fatura tarihine göre) ve tahsil edilen (ödeme tarihine göre) yan yana çubuklar; çubuğun üzerine gelince ayın tutarları görünür, **Tablo** aynı veriyi tablo olarak gösterir.
- **Müvekkil bazında:** her müvekkilin fatura adedi, kesilen, tahsil edilen ve açık tutarı; müvekkil adına basınca liste o müvekkile süzülür.
- **Filtreler:** müvekkil, dönem (son 12 ay, bu yıl, geçen yıl, tümü), raporlama para birimi ve durum. Farklı para birimindeki faturalar Avrupa Merkez Bankası'nın günlük referans kuruyla (frankfurter.app, günde bir kez alınır; isteğe yalnızca para birimi kodları gider) raporlama para birimine çevrilir; kur alınamazsa o tutarlar toplamlara katılmaz ve uyarı çıkar.

## Treffungmeisterin (toplantılar)
Toplantı arşivi, not editörü, ses kaydı, transkript ve tutanak (minutes). Her toplantı kayıt klasöründe `_toplantilar\<tarih saat ad>` klasöründe durur: `meeting.json`, ses dosyaları, yüklenen transkriptler ve tutanaklar, her değişiklikte güncellenen `Tutanak.md`. Kayıt Secretary'de yapılmaz; kaydı ya da tutanağı sonradan yüklersin.
- **Toplantı bilgileri:** ad, tarih, müvekkil, matter, yer/bağlantı. **Katılımcılar** kutucuk olarak eklenir (Enter ya da virgül; `Ad Soyad <e-posta>`, daha önce görülen adresler önerilir); kurumları e-postalardaki gibi bulunur, × ile çıkarılır.
- **Not editörü:** belge gibi yazılır; her satır bir blok:
  - Türler: Metin, Başlık, Madde, Numaralı, Görev (işaret kutulu), Karar, Soru, Önemli. Satır başında `# `, `- `, `1. `, `[] `, `> `, `? `, `! ` ya da `Karar: `, `Görev: ` yazınca tür kendiliğinden değişir; üstteki araç çubuğu ya da `Alt+1…8` ile de seçilir.
  - `Enter` yeni satır (madde, numaralı ve görev listesi devam eder; boş satırda Enter listeden çıkar), `Shift+Enter` satır içi alt satır, `Tab` / `Shift+Tab` girinti, `Backspace` satır başında türü kaldırır ya da üst satırla birleştirir, `Ctrl+Enter` görevi tamamlar, `Alt+Shift+↑↓` satırı taşır, oklar satırlar arasında gezer.
  - Çok satırlı metin yapıştırılınca (Word, e-posta, madde listeleri) satırlar bloklara bölünür.
  - **Odak** düğmesi yalnızca editörü gösterir (Esc ile çıkılır).
  - Ses çalarken yazılan satır kaydın o anına bağlanır; zamanına tıklayınca kayıt oraya gider. ⏱ (`Ctrl+Shift+T`) satırı sesin o anına bağlar. Araç çubuğundaki mini oynatıcı: `Ctrl+.` oynat/duraklat, `Ctrl+,` 5 sn geri.
- **Sağ panel:**
  - **Ses:** kayıt yükle ve dinle.
  - **Transkript:** Teams `.vtt`/`.docx`, `.srt`, zaman damgalı `.txt`, Whisper/benzeri `.json`. Satırlar sese bağlanır, ses çalarken o satır vurgulanır; konuşmacı adı değişince bütün satırlarda değiştirmeyi sorar; `＋` satırı notlara ekler.
  - **Tutanak:** minutes / tutanak belgesi (Word, PDF, metin) yükle ya da metni yapıştır; yerinde düzenlenir. **Notlara aktar** satırları başlık ve madde yapısıyla not editörüne alır. Zaman damgası olmayan yüklenen metinler kendiliğinden tutanak sayılır.
  - **Özet ve görevler:** notlardan, tutanaklardan ve transkriptten özet, kararlar, görevler ve açık sorular; notlar değiştikçe kendiliğinden güncellenir. Görevler: not editöründeki görev satırları, tutanaktaki `Aksiyonlar` / `Action items` bölümü, `gönderecek`, `göndereceğim`, `please send…`; sorumlu `Ad: …`, `@Ad`, `(Sorumlu: Ad)`, `… → Ad` biçimlerinden ya da konuşmacıdan, tarih varsa deadline. Açık görevler Approval desk'te ve Asistan takviminde görünür.
- **Outlook / takvim:** Asistan'a bağlanan Outlook takvimindeki (ya da elle eklenen) yaklaşan toplantılar arşivin üstünde listelenir. **📝 Not al** toplantı dosyasını açar; ad, saat, yer, katılımcılar ve takvimdeki gündem hazır gelir. Toplantı başlamışsa **ŞİMDİ** etiketiyle öne çıkar.
- **Yükleme:** arşive sürüklenen dosyalardan toplantı açılır; aynı adlı ses, transkript ve tutanak tek toplantı olur.
- **Arama:** başlık, katılımcı, kurum, not, tutanak ve transkript içinde; müvekkile göre süzme.
- **Tutanağı indir** (.md) ya da **Tutanağı dosyala**: tutanak onay ekranından müvekkilin matter'ına belge olarak dosyalanır.

## Asistan (takvim)
Kişisel takvim. Etkinlikler bu tarayıcıda tutulur ve kayıt klasörüne `_asistan\takvim.json` olarak yedeklenir.
- **Görünümler:** Gün, Hafta (saat ızgarası, çakışan etkinlikler yan yana, şimdiki zaman çizgisi), Ay, Ajanda (60 gün). Klavye: `←` / `→` önceki / sonraki, `T` bugün, `D` `W` `M` `A` görünüm, `N` hızlı ekle.
- **Hızlı ekle:** doğal dille yazılır, yazarken nasıl anlaşıldığı gösterilir: `yarın 14:30 Mavi Enerji görüşmesi @Ofis`, `Cuma saat 15-16 müvekkil toplantısı`, `her pazartesi 9:00 ekip toplantısı`, `hafta içi her gün 8:30 posta kontrolü`, `18 Aralık duruşma` (saat yoksa tüm gün), `öbür gün akşam 7 yemek`, `3 gün sonra rapor teslimi`, `tomorrow 3pm call`. Müvekkil adı geçiyorsa etkinliğe bağlanır.
- **Etkinlik penceresi:** tüm gün, başlangıç/bitiş, tekrar (her gün, hafta içi, her hafta, iki haftada bir, her ay, her yıl; bitiş tarihi), hatırlatma, yer/bağlantı, müvekkil, matter, not. Tekrarlanan etkinlikte yalnızca o gün silinebilir. **Toplantı notu aç** etkinlikten Treffungmeisterin toplantısı açar.
- Boş bir saate tıklayınca o saatte etkinlik açılır; gün başlığına tıklayınca güne geçilir.
- **Takvimde ayrıca:** Treffungmeisterin toplantıları ve tarihli toplantı görevleri, Correspondence desk'teki e-posta deadline'ları ve tarihli yapılacaklar. Yandaki kutulardan açılıp kapanır.
- **Bugün paneli:** sıradaki etkinlik ve kalan süre, bugünün listesi, gecikmiş ve 3 gün içindeki tarihler, küçük ay takvimi. Approval desk'te bugün kalan etkinlik sayısı görünür.
- **Hatırlatmalar:** Secretary açıkken uygulama içinde ve izin verilirse masaüstü bildirimi olarak; varsayılan hatırlatma ve süre ayarlanır.
- **Outlook takvimi otomatik:** klasik masaüstü Outlook'taki makro (Correspondence'taki e-posta makrosuyla tek kod) takvimi her açılışta ve takvimde her değişiklikte `C:\Secretary\Takvim\outlook.ics` dosyasına yazar (son 30 gün ve önümüzdeki 6 ay, toplantı davetleri dahil). Asistan'da **Outlook takvim klasörünü seç** ile klasör bir kez seçilir; Secretary dakikada bir okur, yeni, değişen ve iptal edilen toplantıları eşitler. Tekrarlanan toplantılar ve tek oturumu kaydırılan seriler doğru gösterilir; burada eklenen müvekkil, matter ve hatırlatma eşitlemede korunur. Dosya bilgisayardan çıkmaz. Yeni Outlook ve web sürümünde makro olmadığından orada `.ics` elle aktarılır.
- **ICS:** Outlook / Google takviminden `.ics` içe aktarılır (tekrar kuralları, hatırlatmalar; aynı etkinlik ikinci kez aktarılınca güncellenir) ve takvim `.ics` olarak dışa aktarılır.

## Yapay zekâ ile özet (Gemini, isteğe bağlı)
**Ayarlar › Yapay zekâ (Gemini) ile özet** bölümüne Google AI Studio'dan alınan API anahtarı girilince (https://aistudio.google.com/apikey) Correspondence desk kartlarında ve toplantıların Özet sekmesinde **✨ Yapay zekâ ile özetle** düğmesi çıkar.
- E-postada özet, önemli noktalar, görevler (tarih ve sorumluyla), karşı taraftan beklenenler, deadline'lar, aciliyet ve etiketler; toplantıda özet, kararlar, görevler ve açık sorular çıkarılır. **Kural tabanlı özete dön** ile eski özete dönülür; elle eklenen görevler korunur.
- **Modelleri listele** anahtarınla kullanılabilen modelleri getirir (varsayılan `gemini-flash-latest`). **Bağlantıyı dene** anahtarı sınar. Seçili model kapatılmışsa ya da kotası dolmuşsa Secretary anahtarınla çalışan başka bir Gemini modelini kendiliğinden dener; hata olursa kartın altında yazar.
- **Otomatik** (anahtar girildiğinde varsayılan olarak açık) son 7 günde gelen yeni e-postaları kendiliğinden özetler; bültenler, otomatik bildirimler ve “Benimle ilgili değil” dediklerin atlanır. News paper açıldığında günün editör notu da kendiliğinden yazılır (günde bir kez).
- Anahtar yalnızca bu tarayıcıda saklanır; kayıt klasörüne, yedeklere ve koda yazılmaz. Kapalıyken hiçbir şey dışarı gönderilmez.
- **Hız:** modelin düşünme payı en aza indirilir, yanıt kısa tutulur, alıntılanan eski yazışmalar kısaltılır; otomatik özet iki e-postayı birlikte işler.
- **Özet biçimi:** Gemini de kartı aynı düzende yazar: yazışma türü, önceki mesaj cümlesi (*“GG.AA.YYYY tarihinde [kimden]’den [ne] istenmiştir.”*), gönderenin değindiği hususlar (en çok 6 madde, kısa), varsa **Deadline mevcuttur** ve görevler. Künye ve ekler e-postanın kendisinden okunur, Gemini'ye bırakılmaz.
- **Correspondence:** e-posta listesinde her yazışmanın özeti ve **✨ Yapay zekâ ile özetle** düğmesi görünür; Gemini e-postanın hangi kayıtlı müvekkille ilgili olduğunu ve cevap gerekip gerekmediğini de söyler. Görevler madde madde, kısa çıkarılır.
- **Belge tanıma:** Ayarlar'daki **Belgeler** kutusu anahtar girildiğinde varsayılan olarak açıktır (kapatılabilir); her yüklemede Gemini kendiliğinden çalışır ve önerileri öneri çiplerinde **✨ Gemini** etiketiyle en üstte görünür. Gemini dosya adı ve metnin ilk ~4.000 karakterine bakarak müvekkil, alt müvekkil, matter, belge tipi, belge adı, tarih, dil ve yön önerir (yön yalnızca öneri çipi olarak gelir). Elle değiştirdiğin alanlara dokunmaz; **Önerinin tamamını uygula** ile hepsi alınır.
- **Gizlilik:** özetlenen metin Google'a gönderilir. Ücretsiz katmanda Google gönderilen içeriği ürünlerini geliştirmek için kullanabilir ve insan incelemeciler okuyabilir; müvekkil yazışmaları için faturalandırması açık (ücretli) bir anahtar kullan. İlk kullanımda onay sorulur.

## Üçüncü taraf
`lib/` içinde pdf.js (Apache-2.0), JSZip (MIT), Tesseract.js ve dil verileri (Apache-2.0), msgreader (Apache-2.0, iconv-lite MIT) yerel kopyaları vardır; belgeler hiçbir sunucuya gönderilmez.
