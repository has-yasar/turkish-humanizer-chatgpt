# Türkçe Metin Doğallaştırıcı

**v1.0.0 · Türkçe · MIT**  |  [English](README.en.md)  |  [Örnekler ve denemeler](ORNEKLER.md)

Makale, mühendislik metni, tez ve resmî e-posta için Türkçe düzenleme talimatları. Metnin ne kadar değişeceğini ve değişikliklerin nasıl gösterileceğini siz seçersiniz.

> **Önce** — Simülasyon sonucunda elde edilen sonuçlara göre gecikmenin 2,4 ns olduğu görülmüştür [3].
>
> **Sonra** — Simülasyonda gecikme 2,4 ns olarak bulunmuştur [3].

## ChatGPT ile başlayın

1. [Tek dosyalık sürümü](Turkce-Metin-Dogallastirici.txt) açın. Dosyayı indirip sohbete ekleyin veya tüm içeriğini kopyalayıp yapıştırın.
2. Aşağıdaki isteği yazın ve düzenlenecek metni ekleyin.

```text
Ekteki Türkçe düzenleme talimatlarını uygula.
Tez ve bitirme projesi modunda orta düzeyde düzenle.
Önce ve sonrasını göster. Anlam ve atıf kontrolü yap.

Metnim
Bu bölüm içerisinde devrenin tasarım aşamaları ele alınmaktadır.
```

Sadece temiz metin için “Bu metni hafifçe düzelt” yeterlidir. Yeni bir sohbette talimatları yeniden paylaşabilirsiniz. Bu depo bağımsız çalışan bir uygulama veya otomatik kurulan bir ChatGPT eklentisi içermez.

## Hangi seçeneği kullanmalıyım?

| Metin | Örnek istek |
| --- | --- |
| Akademik makale | Bulgularımı orta düzeyde düzenle. Atıf kontrolü yap. |
| Mühendislik ve teknik metin | Simülasyon raporunu kapsamlı düzenle. Değişiklikleri göster. |
| Tez ve bitirme projesi | Yöntem bölümünü hafifçe düzelt. Anlam kontrolü yap. |
| Resmî e-posta | Danışmanıma yazdığım e-postayı orta düzeyde düzenle. |

**Hafif** yazımı ve dil bilgisini düzeltir. **Orta** tekrarları azaltır ve cümleleri sadeleştirir. **Kapsamlı** aynı bölümdeki bilgi akışını da düzenler. Varsayılan düzey ortadır.

**Karşılaştırmalı** seçeneği eski ve yeni ifadeleri gerekçeleriyle gösterir. Anlam ve atıf koruması her düzeyde uygulanır. **Raporlu** seçeneği anlam kontrolünün sonucunu görünür kılar. İki sürümü karşılaştırmak için “Özgün metin ve düzenlenmiş metin arasındaki anlam kaymalarını bul” yazıp iki metni etiketleyin.

## SKILL.md destekleyen ortamlar

[SKILL.md](SKILL.md), [references](references/) ve [LICENSE](LICENSE) dosyalarını aynı klasör yapısıyla turkish-humanizer adlı dizine yerleştirin. Kullandığınız aracın yerel beceri yükleme yöntemini izleyin. Tek dosyalık sürüm aynı düzenleme kurallarını içerir. Ayrıntılı dil rehberleri tam pakettedir.

## Sınırlar

Sonucu özgün metinle karşılaştırın. Model önemli bir ayrıntıyı atlayabilir. Atıf koruması kaynakların doğruluğunu kanıtlamaz. Word alanlarının, otomatik kaynakça bağlantılarının ve sayfa düzeninin korunması garanti edilmez. Hassas verileri paylaşmadan önce anonimleştirin. Akademik çalışmalarda kurumunuzun yapay zekâ kullanım kurallarını izleyin.

## Kaynak

[Enes Ozturk’un turkish-humanizer projesinden](https://github.com/DevVettel/turkish-humanizer) uyarlanmıştır. Bu sürüm dört metin türü, üç müdahale düzeyi ve isteğe bağlı karşılaştırma ile denetim raporları ekler. [MIT lisansı](LICENSE) dağıtımlarda korunmalıdır.
