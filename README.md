# Ne İzlesek?

Ne izleyeceğine karar veremeyenler için Ne İzlesek?, ruh hâli veya yazılı tür ve süre tercihlerine göre 1.000 filmlik havuzdan üç film önerir.

## Canlı önizleme

[Ne İzlesek? uygulamasını aç](https://neizlesekfilm.netlify.app/).

`index.html` dosyasını tarayıcıda açabilir veya proje klasöründe `python -m http.server 8000` komutunu çalıştırıp `http://localhost:8000` adresinden deneyebilirsin. Uygulama üyelik istemez; seçimler tarayıcıda kalır. Posterler internet bağlantısı gerektirir.

Kodun ana akışı ve dosyaların görevleri için [`docs/nasil-calisiyor.md`](docs/nasil-calisiyor.md) dosyasına bak.

Kullanıcı yorumları ve v2 kararları: [`docs/feedback.md`](docs/feedback.md). Benzer uygulama karşılaştırması: [`docs/karsilastirma.md`](docs/karsilastirma.md). Metin ve etkileşim denetimi: [`docs/slop-denetimi.md`](docs/slop-denetimi.md).

## İlk sürüm

- 1.000 filmlik havuzdan ruh hâli, tür, süre ve kaçınılacak içerik tercihleriyle eşleştirme
- Her seçimde alt alta üç öneri ve yeni bir üçlü liste oluşturma
- Türkçe yazılı tariften doğrudan film önerisi bulma; elle seçilen kutulardan bağımsız çalışma
- IMDb kataloğundaki tüm türler ve yeni ruh hâli seçenekleri
- Telefon ve masaüstüne uyumlu, renkli film kartları
- Anonim geri bildirim formu için Web3Forms bağlantısı

Film verisi Hugging Face'te paylaşılan IMDb Top 1000 CSV'sinden hazırlanmıştır. Veri kümesi CC0 olarak listelenmiştir; film posterleri Amazon/IMDb görsel bağlantılarıdır ve kaynağın hakları geçerlidir. Poster tıklanınca IMDb araması açılır. Bir kapak yüklenemezse renkli yedek görünür. İngilizce konu özetleri öneri gösterilirken MyMemory'nin ücretsiz API'siyle Türkçeye çevrilir; istek yalnızca herkese açık film konu metnini gönderir, seçilen tercihleri göndermez. Ücretsiz, anahtarsız kullanım günlük 5.000 karakterle sınırlıdır; sınır aşılır ya da servis kullanılamazsa uygulama ücretli servise geçmez ve Türkçe çevirinin yüklenemediğini gösterir. Çeviriler tarayıcıda saklanır. IMDb Top 1000 listesindeki tür/yıl/süreye göre ruh hâli eşleşmeleri uygulamanın kendi basit sınıflandırmasıdır; içerik uyarıları da sınırlıdır.

Kaynak: [IMDb Top 1000 film veri kümesi](https://huggingface.co/datasets/drossi/EDA_on_IMDB_Movies_Dataset).

## Lisans

Uygulama kodu [MIT Lisansı](LICENSE) ile paylaşılır. Film verisi ve posterler kendi kaynaklarının lisans ve kullanım koşullarına tabidir.

## Anonim geri bildirimi yayımlama

Web3Forms erişim anahtarı formda ayarlı. Geri bildirim formunun çalışması için güncel `site-dist` içeriğini Netlify'da yayımla. Erişim anahtarı tarayıcıda görünür; Web3Forms bunu istemci tarafında kullanılmak üzere tasarlamıştır. Uygulamanın başka gizli API anahtarı yoktur.
