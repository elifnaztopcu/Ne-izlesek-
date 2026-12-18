# Kullanıcı geri bildirimleri

17 Aralık 2026'da uygulamanın anonim formuna gelen mesajlar ve gruptaki yorumlar, isimler çıkarılarak kaydedildi. Form anonim olduğu için mesajların kaç farklı kişiden geldiği doğrulanamıyor. Aşağıdaki değişiklikler yerel sürümde hazırdır.

## Güçlü bulunanlar

- Ruh hâline göre öneri fikri farklı ve ilgi çekici bulundu.
- Süre filtresi beğenildi.
- Görsel tasarım ve temel akış için olumlu yorumlar geldi.

Elif, gruptaki arkadaşlarının uygulamalarına yorum yaptığını bildirdi. Yorumların tam metinleri bu depoda bulunmuyor. 17 Aralık'ta paylaşılan ekran görüntülerinde Web3Forms bildirimleri e-posta kutusunda görünüyordu.

## Gelen yorumlar ve kararlar

| Geri bildirim | Karar |
| --- | --- |
| Film açıklamaları yarıda kesiliyor; postere dokununca IMDb açılıyor ve bu davranış beklenmedik. | **Yaptım:** Konu özetini tam göster; IMDb bağlantısını posterden ayırıp açıkça etiketle. |
| Eski filmler çıkıyor; yıl filtresi isteniyor. | **Yaptım:** Öneri formuna yayın yılı alt sınırı ekle. |
| “Yeni 3 film öner” bazen çalışmıyor gibi görünüyor. | **Yaptım:** Yeni liste üretirken önceki üçlüyle aynı sonuçları tekrarlamayı önle; az eşleşmede tekrar olabileceğini açıkla. |
| Filmleri izledim diye işaretleyip sonraki önerilerden çıkarma ve izlenenler arşivi isteniyor. | **Yaptım:** İzledim düğmesi, tarayıcıda saklanan arşiv ve izlenenleri dışlama seçeneği eklendi. |
| Daha fazla ruh hâli ve yazıyla doğrudan tarif etme istendi. | **Yaptım:** Romantik ve nostalji modları eklendi; yazılı tarif mevcut seçimleri işaretlemeden doğrudan film öneriyor. |
| Tür seçeneklerinin artırılması istendi. | **Yaptım:** Katalogda bulunan 21 türün tamamı filtreye eklendi. |
| Seriler ve belgeseller de önerilsin. | **Yapmadım (bu sürümde):** Mevcut katalog 1.000 filmden oluşuyor; dizi/belgesel kataloğu ve ayrı içerik türü verisi gerektiriyor. |
| Modu yazarak arama, daha çok filtre ve filme puan verme önerildi. | **Kısmen yaptım:** Yazılı tarif ve yıl filtresi var. Puanlama eklemedim çünkü ayrı bir puan geçmişi ve arayüz gerektiriyor. |
| Veritabanında kaç film olduğu soruldu. | **Yaptım:** Arayüzde ve README'de 1.000 filmlik havuz bilgisi belirtiliyor. |

## Uygulanan iyileştirmeler

1. Özet metni artık iki satırda kesilmez; IMDb'ye giden bağlantı ayrı ve belirgin olur.
2. Kullanıcı en eski yayın yılını seçebilir; yazılı tarif mevcut seçimleri değiştirmeden yıl/süre/tür/mod isteğine göre öneri bulur.
3. Yeni öneri isteği, yeterli sayıda eşleşme varsa hemen önce gösterilen üç filmi aynı liste olarak tekrarlamaz. Eşleşme üç veya daha az filmse tekrar olabileceği belirtilir.
4. Yeni mood seçenekleri ve katalogdaki bütün türler seçim ekranına eklendi.
5. İzlenenler arşivi ve dışlama seçeneği eklendi. Geri bildirim formu sağ üstteki mesaj düğmesinden açılıyor.
6. Türkçe ve İngilizce arayüz seçimi eklendi.

Yazılı tarif eşleştirmesi kural tabanlıdır; gerçek bir üretken AI servisi değildir. Böylece kullanıcı tarifi harici servise gönderilmez ve API anahtarı/ücreti gerekmez.

## Ekip dışı kullanım

Elif, uygulamayı ekip dışından üç arkadaşına gönderdiğini ve üçünün de çok beğendiğini bildirdi. Kullanım sırasında görülen duraksamalar ve kişilere göre ayrı yorumlar henüz kaydedilmedi. Bu nedenle her biri için bir sorun veya öneri uydurulmadı.

| Kaynak | Gözlem | Karar |
| --- | --- | --- |
| Arkadaş 1 | Elif'in aktarımına göre beğendi. | Ek değişiklik yok, somut sorun bildirilmedi. |
| Arkadaş 2 | Elif'in aktarımına göre beğendi. | Ek değişiklik yok, somut sorun bildirilmedi. |
| Arkadaş 3 | Elif'in aktarımına göre beğendi. | Ek değişiklik yok, somut sorun bildirilmedi. |

T6'nın gözlem kısmı için arkadaşlar kullanırken takıldıkları yer varsa sonradan eklenmeli.
