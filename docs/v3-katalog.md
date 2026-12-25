# Ne İzlesek? — V3 katalog güncellemesi (25 Aralık 2026)

- Mevcut IMDb Top 1000 CSV ve `movies-data.js` değiştirilmedi. 34 yeni film/dizi `recent-catalog.js` dosyasından eklenir. Her yapımın kaynak URL'si ve doğrulama tarihi kayıtlıdır. İngilizce/Türkçe özgün kısa özetler hazırlanmıştır. Dizi süreleri ortalama/yaklaşık bölüm süreleridir.
- Yayıncı/servis bilgisi Netflix Tudum, Prime Video veya TVmaze sayfalarından alınmıştır. Bölgesel abonelik, kiralama veya Türkiye'de izlenebilirlik garantisi değildir. TVmaze dizi bilgilerine kaynak bağlantıları eklenir. TVmaze görselleri erişilebilir olduğunda API'den alınır; yoksa renkli yedek görünür.
- Film/dizi, platform, yayın yılı ve güncellik tercihi filtreleri; gençlik ve platform ifadelerini tanıyan Türkçe/İngilizce tarif arama; daha güncel yapımları öne çıkaran puanlama. Eski yapımlar, izlenenler arşivi ve geri bildirim korunmuştur. İçerik etiketleri yaklaşık tür/tanım temelli olup resmî yaş sınıflandırması değildir.
- 10.000+ otomatik güncellenen katalog hedefi henüz tamamlanmadı. TMDB API anahtarı ve kullanım izni gerekir. [Resmî API belgeleri](https://developer.themoviedb.org/docs/getting-started) · [Lisans ve atıf koşulları](https://developer.themoviedb.org/docs/faq). Ticari kullanım için uygun lisans edinilmelidir. API anahtarı istemci tarafına veya GitHub'a yazılmamalıdır.
- Test: `node scripts/test-v3-catalog.cjs` ve `node scripts/test-week3-improvements.cjs`.

## Canlı doğrulama

Netlify V3 yayını 25 Aralık 2026 tarihinde doğrulandı: https://neizlesekfilm.netlify.app/. Canlı sitede `Prime Video gençlik dizisi` tarifi 7 eşleşme döndürdü; Motorheads, My Undead Yokai Girlfriend ve Maxton Hall gösterildi. Bölüm süreleri ve kaynak bağlantıları görünüyordu. Öneriler liste yenilendiğinde değişebilir.

TVmaze API kaynak verisi [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/) koşullarına tabidir; [TVmaze API kullanım koşulları](https://www.tvmaze.com/api). TMDB kullanılmadı.
