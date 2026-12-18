# V2 metin ve arayüz denetimi

17 ve 18 Aralık 2026'da uygulamanın, README'nin ve etkileşimlerin üzerinden geçildi. Kararlar kullanıcı geri bildirimlerine ve akış incelemesine dayanıyor. V2 düzenlemeleri yerel dosyalara işlendi.

## Düzeltilenler

### 1. Film özetinin kesilmesi

- **Önce:** Kart özeti CSS'te iki satırla sınırlandırılıyor, devamı görünmüyordu.
- **Sonra:** Konu özeti kartın içinde tam gösteriliyor.
- **Neden:** Bir kullanıcı açıklamayı okuyamadığını belirtti.

### 2. IMDb'ye giden tıklamanın belirsiz olması

- **Önce:** Poster görünmez bir bağlantı alanının tamamını kaplıyor, kullanıcı görsele basınca IMDb araması açılıyordu.
- **Sonra:** Poster bilgi amaçlı; IMDb'ye giden ayrı bağlantı “IMDb'de incele” diye etiketli.
- **Neden:** Bir kullanıcı film açıklamasını açmaya çalışırken IMDb'ye yönlendirildiğini bildirdi.

### 3. Öneri yenilemenin aynı listeyi gösterebilmesi

- **Önce:** Öneri havuzu döngüsü sıfırlanınca aynı üç film yeniden seçilebiliyordu; buton çalışmıyor gibi görünüyordu.
- **Sonra:** Eşleşme sayısı üçten fazlaysa yeni listede önceki üçlünün aynısı gösterilmiyor. Üç veya daha az film eşleştiğinde tekrar olabileceği kullanıcıya söyleniyor.
- **Neden:** Geri bildirimde “Yeni 3 film öner” davranışı sorgulandı.

## Kontrol edilenler

- Boş ruh hâli ve eşleşme bulunmama mesajları, kullanıcıya ne yapacağını söylüyor.
- Formdaki butonlar işlevli; öneriler yerel kataloğa ve seçilen filtrelere dayanıyor.
- README kaynak veri ve çeviri servisi kullanımını açıklıyor; uygulamanın 1.000 filmden oluşan sınırı belirtiliyor.
- Yıl seçimi, eski filmlerle ilgili geri bildirime göre eklendi.
- Tarif kutusu “AI” diye tanıtılmıyor: yerel ve kural tabanlı filtre eşleştiriyor; gerçek AI kullandığına dair yanlış bir iddia yok.
- Dizi ve belgesel kataloğu sonraki sürüm için kaydedildi. Yazılı tarif kural tabanlı çalışır.

## 18 Aralık düzenlemeleri

| Önce | Sonra |
| --- | --- |
| Yazılı tarif mod seçeneklerinin içindeydi. | Ayrı bir kartta, doğrudan öneri getiren bir alan oldu. |
| Aynı renkli mod kartları birbirine benziyordu. | Renkler ve seçili durumlar ayrıldı. Gerçek hikâye modu kaldırıldı. |
| Konu yüklenirken ve geri bildirim gönderilirken durum belirsizdi. | Yükleniyor ve hata mesajları eklendi. |
| İzlenen filmleri takip etmek mümkün değildi. | Arşiv, işaretleme ve izlenenleri dışlama seçeneği eklendi. |
| Geri bildirim formu sayfanın altındaydı. | Sağ üstten açılan mesaj kutusuna taşındı. Film önerileri sağ sütunda kaldı. Dil seçimi ve ayrı arşiv sayfası eklendi. |

Önceki ve sonraki ekranlar README'de yer alır. Görüntüler arşiv ve dil seçimi eklenmeden önceki düzenlemeyi gösterir.
