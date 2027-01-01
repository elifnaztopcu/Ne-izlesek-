# Ne İzlesek? 🎬

## 1. Proje Hakkında

Ne İzlesek?, film veya dizi seçmekte kararsız kalan kullanıcılar için geliştirdiğim bir web uygulamasıdır. Kullanıcının ruh hâline, tür tercihine, ayırabileceği süreye veya yazılı tarifine göre üç farklı öneri sunar.

Güncel katalogda 1.034 film ve dizi bulunur. Uygulama Türkçe ve İngilizce dil desteği sunar; izlenen yapımlar arşive eklenebilir.

## 2. Canlı Uygulama

[Ne İzlesek? uygulamasını incele](https://neizlesekfilm.netlify.app/)

![V2 uygulama ekran görüntüsü](docs/screenshots/after-v2/ana-ekran.png)

Bu görsel V2 sürümüne aittir. Güncel V3 sürümü canlı bağlantıdan incelenebilir.

## 3. Kurulum ve Çalıştırma

Uygulama HTML, CSS ve JavaScript ile geliştirilmiştir. Ek npm paketi kurulmasına gerek yoktur.

**Gereksinimler:** Git, Python 3 (yerel sunucu için), güncel bir tarayıcı ve Node.js (otomatik testler için; Node.js 22+ önerilir).

```bash
git clone https://github.com/elifnaztopcu/Ne-izlesek-.git
cd Ne-izlesek-
python -m http.server 8000
```

Tarayıcıda http://localhost:8000 adresini açın. Python komutu sisteminizde `python3` ise onu kullanın.

## 4. Klasör Yapısı

Week 4 kapsamında hedeflenen klasör düzeni:

```text
Ne-izlesek-/
├── src/
├── public/
├── data/
├── scripts/
├── tests/
├── docs/
├── index.html
├── archive.html
├── paylas-v2.html
├── netlify.toml
├── .gitignore
├── LICENSE
└── README.md
```

| Klasör | Açıklama |
|---|---|
| src | Uygulamanın JavaScript ve CSS dosyaları |
| public | Görseller ve ikonlar |
| data | Film ve dizi verileri |
| scripts | Veri düzenleme ve kontrol betikleri |
| tests | Otomatik test dosyaları |
| docs | Dokümantasyon ve ekran görüntüleri |

HTML dosyaları, yayınlama yapısıyla uyumlu olması için ana dizinde kalır. Klasör taşıma işlemi tamamlanana kadar bazı dosyalar kök dizinde ve testler scripts/ altında bulunur.

## 5. Testler

Klasör düzeni tamamlandıktan sonra:

```bash
node tests/test-v3-catalog.cjs
node tests/test-week3-improvements.cjs
```

Mevcut eski dosya düzeninde ise aynı testler `node scripts/test-v3-catalog.cjs` ve `node scripts/test-week3-improvements.cjs` komutlarıyla çalıştırılır.

Testler katalog bütünlüğü, öneri çeşitliliği, dil desteği ve çeviri hatalarında uygulamanın davranışını kontrol eder.

## 6. Lisans ve Kaynaklar

Projenin kaynak kodu [MIT lisansı](LICENSE) altında paylaşılır.

- [IMDb Top 1000 veri seti (Hugging Face)](https://huggingface.co/datasets/drossi/EDA_on_IMDB_Movies_Dataset): film verileri.
- IMDb ve Amazon: film afişi bağlantıları.
- MyMemory API: film özetlerinin çevirisi.
- Web3Forms: anonim kullanıcı geri bildirimi.
- Netlify: uygulamanın yayımlanması.

Film verileri ve afişler kendi kaynaklarının lisans ve kullanım koşullarına tabidir. [V3 kaynakları ve testleri](docs/v3-katalog.md).

## 7. Bilinen Sorunlar ve Sınırlamalar

- Öneriler mevcut katalogdaki yapımlarla sınırlıdır.
- MyMemory ücretsiz çeviri servisinin günlük kullanım sınırı vardır; çeviri başarısız olursa orijinal özet gösterilir.
- Bazı film afişleri internet bağlantısına ve harici kaynaklara bağlıdır.
- Yayın platformlarının erişilebilirliği ülkeye ve tarihe göre değişebilir.

## Ek Dokümantasyon

- [Uygulama nasıl çalışıyor?](docs/nasil-calisiyor.md)
- [Kullanıcı geri bildirimleri](docs/feedback.md)
- [Benzer uygulama karşılaştırması](docs/karsilastirma.md)
- [Metin ve etkileşim denetimi](docs/slop-denetimi.md)
- [Okuma notları](docs/okuma-notlari.md)
- [Metin örnekleri](docs/slop-ornekleri.md)
