# Ne İzlesek? nasıl çalışıyor?

## Ana akış

1. `index.html`, tercih formunu ve sonuç alanını ekrana koyar. Mod, tür, kaçınılacak içerik ve süre kontrolleri bu formdadır.
2. `app.js`, kullanıcının seçtiği değerleri formdan okur. Yazılı tarif kutusu tanıdığı Türkçe ifadeleri öneri kriterlerine çevirip sonuçları doğrudan getirir; mod/tür kutularını değiştirmez ve metni bir AI servisine göndermez.
3. `movies-data.js`, `window.movieCatalog` içine 1.000 filmlik kataloğu yükler. `getMatches()` süre, mod, tür ve kaçınılacak içerik ölçütlerini uygulayıp uygun filmlere puan verir.
4. `renderRecommendation()` en yüksek puanlı uygun filmler arasından daha önce gösterilmemiş en fazla üç filmi seçer ve sonuç kartlarını oluşturur. “Yeni 3 film öner” aynı seçimlerle başka bir liste getirir.
5. Her film kartında konu özeti önce Türkçeye çevrilmeye çalışılır. Başarılı çeviri tarayıcının `localStorage` alanında saklanır; servis çalışmazsa uygulama ücretli bir servise geçmeden kısa bir hata mesajı gösterir.
6. Anonim geri bildirim formu `app.js` içinden Web3Forms'a gönderilir. Erişim anahtarı `index.html` içindeki gizli form alanında ayarlıdır; güncel site sürümü yayımlandıktan sonra form kullanılabilir. Anahtar tarayıcıda görünür ve Web3Forms bunu istemci tarafı kullanım için tasarlamıştır.

## Dosyalar

- `index.html`: Türkçe sayfa içeriği, tercih formu, öneri alanı ve geri bildirim formu.
- `styles.css`: renkli kartlar, düzen, telefon görünümü ve küçük ekran kuralları.
- `app.js`: tercihleri okuma, film eşleştirme, puanlama, üç öneriyi çizme, Türkçe konu özeti ve geri bildirim gönderimi.
- `movies-data.js`: uygulamanın kullandığı film kataloğu.
- `build-catalog.py` ve `imdb_top_1000_source.csv`: kaynak veri dosyasından tarayıcı kataloğu üretmek için kullanılan betik ve girdi.

## İki teknik karar

- Film kataloğu tarayıcıya `movies-data.js` ile yüklenir; bu ilk sürümde ayrı bir sunucu veya veritabanı gerektirmez.
- Tercihler bir sunucuya gönderilmez. Türkçe özet servisine yalnızca herkese açık film konusu metni gider; seçilen mod ve filtreler bu isteğe eklenmez.
