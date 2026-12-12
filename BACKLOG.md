# Backlog

Sırası öncelik sırasıdır. Ölçümler 20 bin belgelik deneme verisiyle (her kayıtta 1.500 karakterlik metin özeti) yapıldı.

## 1. Tarayıcı yedeği ~2.500 belgede doluyor (veri güvenliği)
- Kayıtların tarayıcıdaki kopyası `localStorage`'da (`sec2.d`). Sınır ~5 MB.
- 3.000 belgede kayıt 5,9 MB → `QuotaExceededError`; `save()` hatayı yutuyor, kopya sessizce eski kalıyor.
- Klasör izni düştüğünde bu eski kopya görünür; izin geri gelince o arada yapılanlar klasördeki dosya ile ezilir.
- Yapılacak: yedeği IndexedDB'ye taşı; yazılamazsa açıkça uyar.

## 2. Her değişiklikte kayıt dosyasının tamamı yeniden yazılıyor; eşzamanlı yazmada kayıp
- `persist()` her işlemde `_secretary-kayit.json`'ı baştan yazıyor (20 bin belgede ~40 MB).
- OneDrive / ortak sürücüde her tıklamada tüm dosya yeniden yükleniyor.
- İki kişi aynı anda kaydederse sonra yazan, öncekinin kayıtlarını siliyor.
- Yapılacak: yazmadan önce dosyayı yeniden oku ve birleştir (UDN + sürüm anahtarıyla), ya da günlük (journal) dosyaları + dönemsel sıkıştırma.

## 3. Kayıt dosyasının ~%80'i tekrar eden metin
- Her kayıtta `x` alanında içeriğin ilk 1.500 karakteri var; tam metin zaten `_secretary-metin.json`'da.
- Yapılacak: `x`'i kayıt dosyasından çıkar, metin dosyasından oku. Beklenen: 40 MB → ~8 MB.

## 4. Tam metin dosyası açılışta bütünüyle yükleniyor
- Belge başına 400 bin karaktere kadar metin tek JSON'da; binlerce uzun sözleşmede yüzlerce MB olabilir.
- Yapılacak: müvekkil bazında parçalara böl, gerektiğinde yükle (ya da IndexedDB'de tut).

## 5. Düşük öncelik
- 50 binin üstünde belge beklenirse arama dizinini Web Worker'a taşı.
- `index.html` tek dosya (~350 KB); bakım için modüllere bölünebilir.
