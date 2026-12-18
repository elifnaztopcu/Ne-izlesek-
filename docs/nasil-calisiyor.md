# Ne İzlesek? nasıl çalışıyor?

## Ana akış

1. `index.html` tercih formunu, tarif kutusunu, sağ sütundaki önerileri ve açılır geri bildirim kutusunu sunar.
2. `app.js` seçilen mod, tür, süre ve yılı okur. Yazılı tarif kullanılırsa tanınan ifadeleri yerel kurallarla filtrelere dönüştürür.
3. `movies-data.js` içindeki 1.000 film arasından `getMatches()` uygun filmleri süzer ve puanlar. İzlenenleri dışlama seçiliyse arşivdeki filmleri atlar.
4. `renderRecommendation()` en fazla üç film seçer. `redrawCurrentResults()` kartları sağ sütunda gösterir. Yenileme düğmesi yeni bir liste ister.
5. İzledim düğmesi ve arayüz dili `ui.js` üzerinden tarayıcıya kaydedilir. `archive.html` ayrı sayfada kayıtları gösterir. İngilizce konu doğrudan katalogdan gelir, Türkçe konu için çeviri istenir.
6. `feedback.js` anonim geri bildirimi Web3Forms'a gönderir. Formun istemci erişim anahtarı HTML dosyalarında bulunur.

## Dosyalar

- `index.html`: Tercih formu, öneri alanı ve geri bildirim penceresi.
- `styles.css`: renkli kartlar, düzen, telefon görünümü ve küçük ekran kuralları.
- `app.js`: Tercihleri okuma, eşleştirme, puanlama, kartları çizme, konu çevirisi ve geri bildirim gönderimi.
- `ui.js`: Dil seçimi, arşiv, tarayıcı kaydı ve mesaj paneli.
- `archive.html` ve `archive-page.js`: İzlenenler sayfası ve dil seçimi.
- `feedback.js`: Geri bildirim penceresindeki formu Web3Forms'a gönderir.
- `movies-data.js`: uygulamanın kullandığı film kataloğu.
- `build-catalog.py` ve `imdb_top_1000_source.csv`: kaynak veri dosyasından tarayıcı kataloğu üretmek için kullanılan betik ve girdi.

## İki teknik karar

- Film kataloğu tarayıcıya `movies-data.js` ile yüklenir; bu ilk sürümde ayrı bir sunucu veya veritabanı gerektirmez.
- Tercihler bir sunucuya gönderilmez. Türkçe özet servisine yalnızca herkese açık film konusu metni gider; seçilen mod ve filtreler bu isteğe eklenmez.
- Arşivi `localStorage` içinde sakladım. Böylece üyelik ve sunucu gerekmiyor. Kayıtlar yalnızca aynı tarayıcıda kalıyor.

## AI ile hazırlanan kodda düzeltilen yer

İlk taslakta film önerileri açılır mesaj paneline taşınmıştı. Yerleşimi düzelttirdim. Öneriler sağ sütunda kaldı, geri bildirim formu sağ üstten açılan pencereye taşındı.
