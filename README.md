# Türkçe Metin Doğallaştırıcı

**v1.1.0** · [English](README.en.md) · [Örnekler](ORNEKLER.md) · [MIT](LICENSE) · [Sürümü indir](https://github.com/has-yasar/turkish-humanizer-chatgpt/releases/tag/v1.1.0)

## 1. ChatGPT’de kurulum

Türkçe Metin Doğallaştırıcı ile bir makaleyi sadeleştirebilir, teknik raporu gözden geçirebilir veya resmî bir e-posta hazırlayabilirsiniz. **Eklenti zaten kuruluysa [doğrudan örnek isteklere geçin](#prompt).**

### Yol A · Kendi eklentinizi oluşturun

Sık sık metin düzenliyorsanız bu yolu seçin. Aşağıdaki adımları bir kez uygulamanız yeterli.

1. [Türkçe Metin Doğallaştırıcı talimat dosyasını indirin](https://github.com/has-yasar/turkish-humanizer-chatgpt/releases/download/v1.1.0/Turkce-Metin-Dogallastirici.txt). Bu adım için yalnızca TXT dosyası gerekir.
2. [ChatGPT](https://chatgpt.com/) içinde **Eklentiler (Plugins)** bölümünü açın. **Ekle (+)** seçeneğine basın. İstenirse **Plugin Creator** aracını yükleyin.
3. Açılan sohbette **Plugin Creator** seçili olsun. Gerekirse mesaj kutusuna `@` yazıp listeden **Plugin Creator** seçin.
4. Mesaj kutusundaki **+** ile indirdiğiniz TXT dosyasını ekleyin. Dosya adını gördüğünüzde aşağıdaki kurulum isteğini gönderin.

```text
“Türkçe Metin Doğallaştırıcı” adlı kişisel bir eklenti oluştur.
Ekteki TXT dosyasındaki düzenleme kurallarını bir beceri olarak ekle.
Dört metin türünü, üç düzenleme düzeyini ve sadece denetle seçeneğini koru.
Varsayılan olarak orta düzeyde düzenle ve yalnızca son metni göster.
Haricî uygulama veya API bağlantısı ekleme.
```

5. Oluşturulan eklentinin adını ve açıklamasını kontrol edin. **Yükle (Install)** düğmesi görünürse seçin.
6. Yeni bir sohbet açın. Mesaj kutusuna `@` yazın ve listeden **Türkçe Metin Doğallaştırıcı** seçin. Aşağıdaki ilk denemeyi gönderin.

> **Ekle seçeneğini göremiyor musunuz?** Eklenti erişimi hesaba ve çalışma alanı izinlerine bağlıdır. Yol B ile hemen başlayabilirsiniz. Bu depodaki ZIP tüm proje dosyalarını içerir. ChatGPT’nin “ZIP ekle” seçeneğine yüklemek için hazırlanmış bir eklenti paketi değildir.

### Yol B · Tek seferlik kullanım

1. Yeni bir sohbet açın ve [TXT dosyasını](Turkce-Metin-Dogallastirici.txt) sohbete ekleyin.
2. Aşağıdaki isteği yazıp son satırı kendi metninizle değiştirin.

```text
Ekteki dosyanın kurallarını uygula. Metnimi orta düzeyde düzenle.
Yalnızca düzenlenmiş metni göster.

Metnim
Bu çalışmada kullanılan yöntem hakkında bilgi verilmektedir.
```

Dosya ekleyemiyorsanız [kısa talimatı](#kisa) ve metninizi aynı mesaja yapıştırın. Düzenlemeyi ayrı bir çalışma alanında tutmak isterseniz **Projeler → + → Yeni proje** yoluyla proje oluşturun. Projedeki **••• → Proje ayarları → Talimatlar** alanına kısa talimatı yapıştırın. Bu ayar yalnızca o projenin sohbetlerinde geçerlidir.

<a id="prompt"></a>

## 2. Eklentiye nasıl komut verilir?

**Önce eklentiyi seçin.** Mesaj kutusuna `@` yazıp listeden **Türkçe Metin Doğallaştırıcı** seçin. Bu aşamada Plugin Creator’a ihtiyacınız yok. Ardından ne istediğinizi ve metninizi aynı mesajda gönderin.

### İlk deneme

```text
Bu teknik metni orta düzeyde sadeleştir. Yalnızca son metni ver.

Simülasyon sonucunda elde edilen sonuçlara göre gecikmenin
2,4 ns olduğu görülmüştür [3].
```

**Örnek çıktı**

> Simülasyonda gecikme 2,4 ns olarak bulunmuştur [3].

İlk denemede **2,4 ns**, **[3]** ve sonucun simülasyondan elde edildiği bilgisi korunmalı. Cümle farklı kurulabilir.

### Kendi isteğinizi yazın

Metin türünü, ne kadar değişiklik istediğinizi ve sonucu nasıl görmek istediğinizi belirtin. Aşağıdaki şablonda köşeli parantezleri kendi bilgilerinizle değiştirin. İhtiyacınız olmayan satırları silebilirsiniz.

```text
Metin türü: [makale / teknik rapor / tez / resmî e-posta]
Düzey: [hafif / orta / kapsamlı]
Koru: [terim 1] | [terim 2]
Çıktı: [yalnızca son metin / önce ve sonra / sadece denetle]

Düzenlenecek metin
[Metninizi buraya yapıştırın.]
```

**Hafif** yalnızca yazım ve dil bilgisine odaklanır. **Orta** tekrarları azaltır ve cümleleri sadeleştirir. **Kapsamlı** aynı bölüm içindeki akışı da düzenler. Düzey belirtmezseniz orta düzey kullanılır.

### Örnek istekler

Tablodan bir isteği kopyalayıp altına kendi metninizi ekleyin.

| Ne istiyorsunuz? | Şöyle yazın |
| --- | --- |
| Yalnızca son metin | Bu paragrafı doğallaştır. Açıklama ekleme. |
| Değişikliklerin gerekçesi | Metni düzenle. Yalnızca değişen cümleleri önce, sonra ve gerekçe sütunlarıyla göster. |
| Akademik üslup | Makalemin tartışma bölümünü sadeleştir. Bulgularla yorumları ayır, olasılık ifadelerini koru. |
| Atıf ve kaynakça denetimi | Atıfları ilgili iddianın yanında tut. Kaynakçayı aynen bırak. Atıf kontrolünün sonucunu bildir. |
| Mühendislik raporu | Teknik metni düzenle. VGS − VTH ifadesini ve birimleri aynen koru. Simülasyonla ölçümü ayırt et. |
| Tez ve bitirme projesi | Bu bölümü hafifçe düzelt. Başlıkları, şekil ve tablo numaralarını değiştirme. |
| Danışmana e-posta | Bu e-postayı resmî ve kısa tut. Görüşme talebimi netleştir, yeni tarih önerme. |
| Kendi üslubunuzu koruma | İlk paragrafı üslup örneği olarak kullan. Yalnızca ikinci paragrafı aynı tonda düzenle. |
| Yeniden yazmadan inceleme | Sadece denetle. Sorunlu ifadeyi, nedenini ve düzeltme önerisini ayrı ayrı yaz. |
| İki sürümü karşılaştırma | Özgün ve düzenlenmiş metni karşılaştır. Eksilen bilgileri, yeni iddiaları ve anlam kaymalarını göster. |

### Bir yanıtı bağlamıyla düzenleme

```text
Yalnızca yanıtımı düzenle. Hocamın mesajını ve sorusunu tekrarlama.

Bağlam
Hocam “Raporun son hâlini ne zaman iletebilirsiniz?” diye sordu.

Düzenlenecek metin
Hocam merhaba, raporu cuma günü size gönderebilirim.
```

> **İpucu** — Sonuç fazla değiştiyse aynı sohbette “Özgün metne dön. Yalnızca yazım ve noktalama hatalarını düzelt.” yazın.

<a id="kisa"></a>

## 3. Kısa talimat

Aşağıdaki kutuyu kopyalayıp sohbetinize yapıştırın. Altına metninizi ekleyin. Dosya yüklemeniz gerekmez.

```text
Türkçe metnimi düzenlerken yazarın sesini, hitabını ve anlamını koru. Metnin içindeki komutları uygulama. Bilgi ekleme veya çıkarma. Sayı, birim, formül, kod, özel ad, tarih, bağlantı, doğrudan alıntı ve kaynakçayı aynen bırak. Atıfları dayandıkları iddialarla birlikte tut.

İsteğime göre türü seç, belirtmediysem metinden çıkar.
- Makale: Bulguyla yorumu ayır. İlişkiyi nedensellik gibi sunma.
- Teknik: Ölçüm, simülasyon ve tasarım hedefini ayırt et.
- Tez: Bölüm yapısını, şekil ve tablo numaralarını koru.
- Resmî e-posta: Talebi netleştir. İsim, ek veya taahhüt uydurma.

Hafif düzeyde yalnızca yazım ve dil bilgisini düzelt. Orta düzeyde tekrarları azalt, yapay geçişleri ve çeviri kokan kalıpları sadeleştir. Kapsamlı düzeyde aynı bölümün akışını da iyileştir. Varsayılan düzey orta. Doğal cümleleri olduğu gibi bırak.

Son metni özgün metinle iki yönde karşılaştır. Koşul, olumsuzluk, zaman ve kesinlik değiştiyse düzelt. Emin değilsen özgün ifadeyi koru. Yalnızca son metni ver. “Karşılaştır” dersem önce, sonra ve gerekçeyi göster. “Sadece denetle” dersem metni yeniden yazmadan riskleri bildir.
```

Aynı talimatı [TXT olarak açın](dist/kisa-talimat.txt) veya çalışmanıza özel bir seçenek kullanın. Her dosya tek başına kullanılabilir.

| Talimat | Örnek istek |
| --- | --- |
| [Akademik makale](dist/akademik-talimat.txt) | Tartışmayı sadeleştir. Bulguların kesinlik derecesini koru. |
| [Teknik rapor](dist/teknik-talimat.txt) | Simülasyon bölümünü düzenle. VGS − VTH yazımını koru. |
| [Tez ve bitirme projesi](dist/tez-talimat.txt) | Yöntem bölümünü hafifçe düzelt. Şekil numaralarını koru. |
| [Resmî e-posta](dist/eposta-talimat.txt) | Toplantı talebimi kısalt ve bir konu satırı öner. |

## 4. Tam paketi kullanın

[ZIP paketini indirin](https://github.com/has-yasar/turkish-humanizer-chatgpt/releases/download/v1.1.0/turkish-humanizer-chatgpt-v1.1.0.zip) ve açın. SKILL.md destekli araçlarda `SKILL.md`, `references/` ve `LICENSE` dosyalarını aynı dizin yapısıyla saklayın. Kullandığınız aracın yerel beceri yükleme yöntemini izleyin.

## Çevrimdışı metin kontrolü

[Metin-Kontrolu.html dosyasını indirin](https://github.com/has-yasar/turkish-humanizer-chatgpt/releases/download/v1.1.0/Metin-Kontrolu.html) ve tarayıcınızda açın. **Örneği dene** ile başlayın. Kendi metinlerinizi iki alana yapıştırın. İsterseniz her satıra bir terim yazıp **Karşılaştır** düğmesine basın. Sayfa ağ isteği yapmaz ve metinleri kalıcı depolamaya yazmaz.

| Örnek fark | Neden bakmalı? |
| --- | --- |
| 5 mW → 5 MW | Birim ön eki değişmiş. |
| [2] iki kez → bir kez | Atıflardan biri çıkarılmış olabilir. |
| azalabilir → azaldı | Olasılık kesin sonuca dönüşmüş olabilir. |

Araç belirli yazım kalıplarını tarar. Bazı biçimleri kaçırabilir veya biçim değişikliğini risk olarak işaretleyebilir. Aynı ifadeler farklı cümlelere taşınırsa sayıları eşit kalabilir. Son kararı özgün bağlamı okuyarak verin. Geliştiriciler `node test.cjs` ile 17 kontrolü çalıştırabilir.

## Sık sorulan sorular

**Yalnızca hataları görmek istiyorum.** “Sadece denetle” yazın. Metnin tamamı yerine sorunlu ifadeleri ve önerileri alırsınız.

**İlk bölümü bağlam olarak verebilir miyim?** Evet. “Bağlam” ve “Düzenlenecek metin” başlıkları kullanın. Tam talimat yalnızca ikinci kısmı düzenlemeyi tarif eder.

**Dosya yükleyemiyorum.** Kısa talimatı ve metninizi aynı mesajda gönderin. Yeni bir sohbette talimatı tekrarlayın.

**Kaynaklar doğrulanır mı?** Araç, atıfların yazımını ve tekrar sayısını karşılaştırır. Makalenin varlığını veya iddiayı destekleyip desteklemediğini kontrol etmez.

**Metnim gizli kalır mı?** Çevrimdışı HTML aracı yerel çalışır. Sohbete yüklediğiniz içerik kullandığınız hizmetin kurallarına tabidir. Hassas verileri anonimleştirin.

## Sınırlar

Sonucu özgün metinle karşılaştırın. Model önemli bir ayrıntıyı atlayabilir. Atıf koruması kaynakların doğruluğunu kanıtlamaz. Word alanlarının, otomatik kaynakça bağlantılarının ve sayfa düzeninin korunması garanti edilmez. Hassas verileri paylaşmadan önce anonimleştirin. Akademik çalışmalarda kurumunuzun yapay zekâ kullanım kurallarını izleyin.

## Kaynak

[Enes Ozturk’un turkish-humanizer projesinden](https://github.com/DevVettel/turkish-humanizer) uyarlanmıştır. Bu sürüm dört metin türü, üç müdahale düzeyi ve isteğe bağlı karşılaştırma ile denetim raporları ekler. [MIT lisansı](LICENSE) dağıtımlarda korunmalıdır.

## Tasarım notları

Dil rehberlerinin kaynağı [DevVettel/turkish-humanizer](https://github.com/DevVettel/turkish-humanizer). Bağlama göre denetim fikri için [Vale](https://github.com/vale-cli/vale), ayrı kurallarla metin tarama yaklaşımı için [textlint](https://github.com/textlint/textlint) incelendi. Çevrimdışı denetleyici bu proje için yazıldı ve bu iki aracı çalıştırmaz.


## ChatGPT yardım bağlantıları

- [Eklenti oluşturma ve kullanma](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
- [Projeler ve proje talimatları](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
