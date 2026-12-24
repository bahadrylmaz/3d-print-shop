# Blog rehberi ve konu takvimi

micronforge.shop/blog için haftalık yazıların kuralları. Her salı bir yazı çıkar. Yazıyı zamanlanmış görev hazırlar;
elle yazarken de aynı kurallar geçerlidir. Ölçülebilir kuralları `npm run blog:kontrol` denetler.

## Amaç

Manisa, İzmir ve Türkiye'den gelen gerçek aramalara cevap vermek ve okuru ilgili hizmet sayfasına götürmek.
Bir yazı tek bir soruya cevap verir. Aynı soruya cevap veren ikinci yazı açılmaz; eskisi güncellenir (`updated` değişir).
Google, yalnız sıralama için çoğaltılmış içeriği cezalandırır: söyleyecek somut bir şey yoksa o hafta yazı çıkmaz.

## Bilgi kaynağı

Atölye hakkında yalnız şu dosyalarda yazan bilgiler kullanılır: `docs/tasarim/METIN.md` (kaynak bilgiler, ses ve ton),
`src/data/hizmetler.js`, `src/data/sss.js`, `src/data/products.js`.

- Uydurulmaz: fiyat, süre, sayı, müşteri hikâyesi, yorum, yapılmış iş, sertifika, stok.
- Modelleme ve boya süresi için sayı verilmez: "işe göre değişir, teklifte yazıyoruz".
- Genel teknik bilgi (reçine güneşte sararabilir gibi) yazılabilir; emin olunmayan bilgi yazılmaz.
- Takvim ve öneriler öneri olarak yazılır, söz gibi değil.
- Lisanslı karakter ve marka adı geçmez.

## Ses

METIN.md §1 geçerli. Özet: kısa cümle, "basıyoruz" dili, ünlem yok, uzun tire yok, "X değil, Y" kalıbı yok,
acele ettirme yok, övgü yok. Giriş paragrafı doğrudan konuyla başlar; genel girizgâh yazılmaz.

## Yapı

`src/data/blogPosts.js` içindeki `yazilar` listesinin sonuna eklenir. Örnek: `sevgililer-gunu-cift-figuru`.

- `keywords[0]` yazının hedef aramasıdır. Başlıkta, girişte ve bir ara başlıkta doğal biçimde geçer.
- 650-1600 kelime, en az 4 bölüm, en az 3 soru. Ara başlıklar okurun soracağı biçimde.
- En az bir bölüm uygulanabilir bir şey verir: takvim, kontrol listesi, kopyalanacak mesaj, karşılaştırma.
- 3-8 iç bağlantı: `[görünen metin](/yol)`. En az biri hizmet sayfasına, biri eski bir yazıya ya da ürüne.
- `published` ve `updated` yayın günüdür. `linkedinBaslik` kısa sosyal başlıktır ("Asıl: devamı").

## Görsel

Kapak atölyenin kendi fotoğraflarından üretilir; konuya uyan bir ile üç fotoğraf seçilir (`public/shop`):

    node scripts/blog-gorsel.mjs kapak <slug> <orta> [sol] [sağ]

`imageAlt` görselde gerçekten ne olduğunu anlatır. Üst üste iki yazıda aynı orta fotoğraf kullanılmaz.

## Yayın

1. `npm run blog:kontrol`, `npx eslint src`, `npm run build` hatasız geçer.
2. Commit'e yalnız `src/data/blogPosts.js`, `public/blog/<slug>.jpg` ve bu dosya girer. Mesaj: `Blog: <başlık>`.
3. master'a ileri sarma ile gönderilir. Zorla gönderme (force push) yapılmaz.
4. Vercel dağıtımından sonra sayfa 200 dönmeli, başlık ve kanonik doğru olmalı, `sitemap.xml` ve `feed.xml` yazıyı içermeli.

## LinkedIn

Her yazı için `sosyal/linkedin/<slug>/` altında (git dışında) iki dosya: `metin.txt` ve `gorsel.png`
(`node scripts/blog-gorsel.mjs linkedin <slug> <orta> [sol] [sağ]`). Gönderiyi Bahadır paylaşır, görev paylaşmaz.
Metin 600-1100 karakter, birinci tekil ya da çoğul kişiyle, yazının bir faydasını kendi içinde verir, sonunda bağlantı:
`https://micronforge.shop/blog/<slug>?utm_source=linkedin&utm_medium=social&utm_campaign=blog` ve en çok 4 etiket.

## Konu takvimi

Sıradaki işaretsiz satır yazılır, yayınlanınca `[x]` ve tarih konur. Liste biterse mevcut yazılarla çakışmayan yeni
satırlar eklenir.

- [x] 2026-12-24 · `sevgililer-gunu-cift-figuru` · sevgililer günü çift figürü
- [ ] `mimarlik-jurisi-maket-3d-baski-takvimi` · mimarlık jürisi maket 3D baskı · Jüriden geriye takvim; hangi parça basılır, hangisi elde yapılır. /mimari-maket
- [ ] `recine-figur-temizligi-ve-bakimi` · reçine figür temizleme · Toz, güneş, kırık, taşıma. /magaza
- [ ] `stl-dosyasi-baskiya-hazirlama` · STL dosyası 3D baskıya hazırlama · Kontrol listesi: kapalı yüzey, duvar, ölçek, birim. /#order
- [ ] `fotograftan-evcil-hayvan-figuru` · evcil hayvan figürü · Tüy, duruş, fotoğraf açıları. /kisiye-ozel-figur
- [ ] `3d-baski-katman-kalinligi-25-mikron` · 3D baskı katman kalınlığı · 25 ve 50 mikron ne değiştirir. /eklemeli-imalat
- [ ] `seffaf-recine-3d-baski` · şeffaf 3D baskı · Cam gibi olur mu, sararır mı, nerede kullanılır. /magaza/ejderha
- [ ] `32-mm-75-mm-minyatur-olcegi` · 32 mm minyatür 3D baskı · Ölçek seçimi, kaide, ayrıntı. /3d-baski-fiyatlari
- [ ] `kalip-oncesi-prototip-kontrol-listesi` · kalıp öncesi prototip · Numunede neye bakılır. /sanayi-prototipi
- [ ] `3d-baski-teklifi-nasil-istenir` · 3D baskı teklif alma · Doğru fiyat için hangi bilgiler gerekir. /3d-baski-fiyatlari
- [ ] `mezuniyet-hediyesi-kisiye-ozel-figur` · mezuniyet hediyesi figür · Kep, cübbe, kaide yazısı, takvim. /kisiye-ozel-figur
- [ ] `maket-olcekleri-1-100-1-200-1-500` · maket ölçekleri · Hangi ölçekte ne görünür, ne kaybolur. /mimari-maket
- [ ] `anneler-gunu-hediyesi-figur` · anneler günü kişiye özel hediye · Aile figürü, eski fotoğraftan çalışma. /kisiye-ozel-figur
- [ ] `boyasiz-astarli-boyali-figur-farki` · figür boyama astar · Üç teslim biçimi, hangisi kime uygun. /magaza
