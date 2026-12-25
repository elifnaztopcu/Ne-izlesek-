Ne İzlesek? film veya dizi seçmekte kararsız kalanlar için ruh hâli ve yazılı tariften üç öneri sunar.

# Ne İzlesek?

V3 kataloğunda 1.034 film ve dizi bulunur. İzlenenleri arşive ekleyebilir ve sonraki önerilerden çıkarabilirsin.

## Canlı önizleme

[Ne İzlesek? uygulamasını aç](https://neizlesekfilm.netlify.app/).

## Önce ve sonra

Aşağıdaki ekran görüntüleri ilk sürüm ve V2 arasındaki tarihsel karşılaştırmadır; V3 canlı bağlantıdan incelenebilir.

| Önce | Sonra |
| --- | --- |
| ![Önce ilk ekran](docs/screenshots/before/ilk-ekran.png) | ![Sonra ilk ekran](docs/screenshots/after-v2/ana-ekran.png) |
| ![Önce öneriler](docs/screenshots/before/sonuclar.png) | ![Sonra öneriler](docs/screenshots/after-v2/film-onerileri.png) |

### V2 arşivi

![İzlenen filmin kapaklı arşiv görünümü](docs/screenshots/after-v2/arsiv.png)

`index.html` dosyasını tarayıcıda açabilir veya proje klasöründe `python -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresinden deneyebilirsin. Uygulama üyelik istemez; seçimler tarayıcıda kalır. Posterler internet bağlantısı gerektirir.

Kodun ana akışı ve dosyaların görevleri için [`docs/nasil-calisiyor.md`](docs/nasil-calisiyor.md) dosyasına bak.

T1 okuma notları [`docs/okuma-notlari.md`](docs/okuma-notlari.md), üç metin örneği [`docs/slop-ornekleri.md`](docs/slop-ornekleri.md) içinde.

Kullanıcı yorumları ve v2 kararları: [`docs/feedback.md`](docs/feedback.md). Benzer uygulama karşılaştırması: [`docs/karsilastirma.md`](docs/karsilastirma.md). Metin ve etkileşim denetimi: [`docs/slop-denetimi.md`](docs/slop-denetimi.md).

## İlk sürüm

- 1.000 filmlik havuzdan ruh hâli, tür, süre ve kaçınılacak içerik tercihleriyle eşleştirme
- Her seçimde alt alta üç öneri ve yeni bir üçlü liste oluşturma
- Yazılı film tarifinden doğrudan öneri bulma; elle seçilen kutulardan bağımsız çalışma
- IMDb kataloğundaki tüm türler ve yeni ruh hâli seçenekleri
- Telefon ve masaüstüne uyumlu, renkli film kartları
- Anonim geri bildirim formu için Web3Forms bağlantısı
- Sağ üstte Türkçe ve İngilizce seçimi ve açılır geri bildirim kutusu
- Ayrı arşiv sayfası, izledim işareti ve izlenenleri önerilerden çıkarma seçeneği

Film verisi Hugging Face'te paylaşılan IMDb Top 1000 CSV'sinden hazırlanmıştır. Veri kümesi CC0 olarak listelenmiştir; film posterleri Amazon/IMDb görsel bağlantılarıdır ve kaynağın hakları geçerlidir. IMDb araması ayrı bağlantıdan açılır. Bir kapak yüklenemezse renkli yedek görünür. Film konu özetleri öneri gösterilirken MyMemory'nin ücretsiz API'siyle çevrilir; istek yalnızca herkese açık film konu metnini gönderir, seçilen tercihleri göndermez. Ücretsiz, anahtarsız kullanım günlük 5.000 karakterle sınırlıdır; sınır aşılır ya da servis kullanılamazsa uygulama ücretli servise geçmez; orijinal İngilizce özeti açıklayıcı bir notla gösterir. Çeviriler tarayıcıda saklanır. IMDb Top 1000 listesindeki tür/yıl/süreye göre ruh hâli eşleşmeleri uygulamanın kendi basit sınıflandırmasıdır; içerik uyarıları da sınırlıdır.

Kaynak: [IMDb Top 1000 film veri kümesi](https://huggingface.co/datasets/drossi/EDA_on_IMDB_Movies_Dataset).

## Lisans

Uygulama kodu [MIT Lisansı](LICENSE) ile paylaşılır. Film verisi ve posterler kendi kaynaklarının lisans ve kullanım koşullarına tabidir.

## Anonim geri bildirimi yayımlama

Web3Forms erişim anahtarı formda ayarlı. Geri bildirim formunun çalışması için güncel `site-dist` içeriğini Netlify'da yayımla. Erişim anahtarı tarayıcıda görünür; Web3Forms bunu istemci tarafında kullanılmak üzere tasarlamıştır. Uygulamanın başka gizli API anahtarı yoktur.

## V3 — güncel film ve dizi kataloğu

1.000 özgün IMDb başlığı korunmuş ve 34 kaynaklı güncel yapım eklenmiştir (toplam 1.034). Film/dizi, yayıncı, yayın yılı ve güncellik tercihleri kullanılabilir. Türkiye'de izleme hakkı/abonelik durumu platforma ve tarihe göre değişir. [V3 kaynakları, testleri ve sınırlamaları](docs/v3-katalog.md).
