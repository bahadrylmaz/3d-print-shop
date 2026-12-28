export const SITE_URL = 'https://micronforge.shop'

// Yazı metinlerinde (intro, paragraphs, bullets, note, faqs.answer) iç bağlantı şöyle yazılır: [görünen metin](/kisiye-ozel-figur)
// Sayfada bağlantıya çevrilir (components/blog/ZenginMetin.jsx); yapılandırılmış veriye duzMetin ile düz metin olarak girer.
export const BAGLANTI_DESENI = /\[([^\]]+)\]\((\/[^)\s]*)\)/g
export const duzMetin = (metin) => metin.replace(BAGLANTI_DESENI, '$1')

// Yeni yazı: listenin sonuna ekleyin, sıralamayı aşağıdaki blogPosts yapar. Kurallar: docs/blog/REHBER.md,
// denetim: npm run blog:kontrol.
const yazilar = [
  {
    slug: 'manisa-3d-baski-hizmeti-rehberi',
    title: 'Manisa 3D Baskı Hizmeti: Figürden Sanayi Prototipine Doğru Seçim',
    seoTitle: 'Manisa 3D Baskı Hizmeti | SLA Reçine Baskı Rehberi',
    description:
      'Manisa’da 3D baskı yaptırmadan önce dosya, reçine, ölçü, kullanım amacı ve teklif süreci hakkında bilmeniz gerekenler. Figür, maket ve prototip için.',
    excerpt:
      'Figür, mimari maket ya da hassas prototip… Doğru sonuç, önce parçanın nerede kullanılacağını netleştirmekle başlar.',
    category: 'Manisa 3D Baskı',
    audience: 'Bireysel & Kurumsal',
    published: '2026-08-12',
    updated: '2026-12-28',
    readTime: '7 dk',
    image: '/blog/manisa-3d-baski-rehberi.webp',
    imageAlt:
      'Manisa 3D baskı atölyesinde SLA reçine figür, mimari maket ve endüstriyel prototip örnekleri',
    keywords: ['Manisa 3D baskı', 'Manisa reçine baskı', '3D baskı hizmeti', 'SLA baskı Manisa'],
    intro: [
      '“Manisa’da 3D baskı nerede yaptırılır?” diye arayan iki kişinin ihtiyacı aynı olmayabilir. Biri fotoğraftan kişiye özel bir figür isterken diğeri küçük bir elektronik kutunun ölçü kontrolünü yapmak, bir mimarlık öğrencisi ise cephe detaylarını yetiştirmek isteyebilir. Bu nedenle iyi bir teklif yalnızca parçanın boyuna değil; kullanım amacına, detay seviyesine ve seçilen malzemeye dayanır.',
      'MicronForge ağırlıkla SLA fotopolimer reçine baskı yapar; renkli ve boyasız işler için [FDM baskı](/fdm-baski) da var. Reçine, küçük yüzey detaylarının ve temiz geometrilerin önemli olduğu figür, minyatür, maket parçası ve hassas sunum prototiplerinde güçlüdür. Her kullanım için tek çözüm değildir; seçim yaparken parçanın gerçek beklentisini konuşmak gerekir.',
    ],
    sections: [
      {
        heading: '3D baskı teklifi isterken hangi bilgileri göndermelisiniz?',
        paragraphs: [
          'En hızlı değerlendirme için model dosyasını, hedef ölçüyü, adet bilgisini ve parçanın nerede kullanılacağını birlikte paylaşın. Dosya yoksa farklı açılardan çekilmiş net fotoğraflar, temel ölçüler ve kısa bir kullanım açıklaması başlangıç için yeterli olabilir. Fotoğraftan modelleme ile hazır dosyanın baskıya hazırlanması aynı iş değildir; teklifin bu iki kalemi ayırması gerekir.',
        ],
        bullets: [
          'Varsa STL, OBJ veya 3MF model dosyası',
          'Milimetre cinsinden hedef en, boy ve yükseklik',
          'Tek parça mı, montajlı mı olacağı',
          'Boyasız, astarlı veya boyalı teslim beklentisi',
          'Dekoratif, sunumluk ya da işlevsel kullanım bilgisi',
          'İstenen adet ve gerçek teslim ihtiyacı',
        ],
      },
      {
        heading: 'SLA reçine baskı hangi işler için tercih edilir?',
        paragraphs: [
          'SLA/MSLA üretimde katmanlar ışıkla kürlenen fotopolimer reçineden oluşur. Küçük yazılar, yüz ifadeleri, doku, ince kabartmalar ve maket cepheleri gibi detaylarda belirgin avantaj sağlar. Manisa’da kişiye özel figür, masaüstü minyatür, kuyumculuk benzeri hassas numune, mimari maket elemanı ve küçük prototip arayanlar çoğunlukla bu detay seviyesini hedefler.',
          'Buna karşılık yüksek sıcaklık, sürekli darbe, kimyasal temas veya taşıyıcı yük bulunan bir parçada yalnızca “reçine baskı olsun” demek yeterli değildir. Uygun teknik reçine, yönlendirme, et kalınlığı ve gerçek koşul testi birlikte düşünülmelidir. Prototip ile nihai üretim parçası aynı kabul edilmemelidir.',
        ],
      },
      {
        heading: 'Manisa merkez ve ilçelerden sipariş verirken',
        paragraphs: [
          'Yunusemre ve Şehzadeler’deki bireysel talepler kadar Akhisar, Turgutlu, Salihli ve Soma’dan gelen dosyalı işler de uzaktan değerlendirilebilir. İlk görüşmede ilçeyi, teslim yöntemini ve tarihi yazmanız planlamayı kolaylaştırır. Üretim öncesinde dijital ön izleme veya ölçü teyidi istemek, özellikle kişiye özel ve teknik parçalarda yanlış anlaşılma riskini azaltır.',
          'Arama yaparken “Manisa SLA baskı”, “Manisa reçine figür baskı”, “Manisa prototip üretimi” ya da doğrudan ihtiyacınız olan ürünün adını kullanmanız daha doğru hizmete ulaşmanızı sağlar. Ancak karar verirken yalnızca en düşük fiyata değil, işin kapsamının açık yazılmasına ve malzemenin kullanımınıza uygunluğuna bakın.',
        ],
      },
      {
        heading: 'Fiyatı neler değiştirir?',
        paragraphs: [
          'Reçine miktarı fiyatın yalnızca bir bölümüdür. Modelin destek ihtiyacı, baskı süresi, başarısız baskı riski, yıkama ve UV kürleme, destek temizliği, modelleme ve varsa boyama işçiliği toplamı etkiler. Çok adetli işlerde aynı parçanın tabla yerleşimi verimli hale gelebildiği için numune onayından sonra adet fiyatı ayrıca hesaplanabilir.',
        ],
        note: 'Sağlıklı teklif için “10 santim bir şey” yerine dosya veya görsel, net ölçü, adet ve kullanım amacını birlikte gönderin.',
      },
    ],
    faqs: [
      {
        question: 'Manisa’da 3D baskı için dosya şart mı?',
        answer:
          'Hayır. Hazır STL, OBJ veya 3MF en hızlı yoldur; dosyanız yoksa fotoğraf, çizim ve ölçüler üzerinden modelleme ihtiyacı ayrıca değerlendirilebilir.',
      },
      {
        question: 'SLA reçine baskı dayanıklı mıdır?',
        answer:
          'Dayanım seçilen reçineye ve parça geometrisine bağlıdır. Dekoratif standart reçine ile işlevsel kullanım için seçilen teknik reçine aynı değildir; gerçek kullanım koşulu teklifte belirtilmelidir.',
      },
      {
        question: 'Manisa dışına gönderim yapılabilir mi?',
        answer:
          'Proje ve teslim yöntemi görüşülerek Türkiye geneli gönderim planlanabilir. Paketleme ve kargo seçimi parçanın boyutuna ve kırılgan detaylarına göre belirlenir.',
      },
    ],
  },
  {
    slug: 'manisa-osb-hassas-prototip-3d-baski',
    title: 'Manisa OSB İçin Hassas Prototip: SLA 3D Baskı Nerede Değer Katar?',
    seoTitle: 'Manisa OSB Prototip 3D Baskı | Hassas SLA Numune',
    description:
      'Manisa OSB firmaları için SLA reçine 3D baskıyla hassas prototip, muhafaza, bağlantı detayı ve sunum numunesi üretiminde doğru kullanım alanları.',
    excerpt:
      'Kalıp ya da seri üretim öncesi küçük geometrileri görmek, ölçüyü kontrol etmek ve sunum numunesi hazırlamak için pratik bir yol.',
    category: 'Endüstriyel',
    audience: 'OSB & Üretim',
    published: '2026-08-12',
    updated: '2026-08-12',
    readTime: '7 dk',
    image: '/blog/manisa-osb-prototip.webp',
    imageAlt: 'Manisa OSB için siyah SLA reçine hassas endüstriyel prototip ve kumpas',
    keywords: ['Manisa OSB prototip', 'endüstriyel 3D baskı', 'SLA prototip Manisa', 'hassas numune üretimi'],
    intro: [
      'Manisa Organize Sanayi Bölgesi’ndeki bir üretim ekibi için 3D baskının değeri, her parçayı nihai ürüne çevirmesinden değil; doğru soruyu hızlı ve düşük riskle cevaplamasından gelir. Bir kapağın formu uygun mu, soket çevresinde yeterli boşluk var mı, müşteri sunumunda ürün nasıl görünecek? Hassas SLA reçine prototip bu tür kararları fiziksel numune üzerinde değerlendirmeyi sağlar.',
      'SLA fotopolimer reçine, küçük ölçekte temiz yüzey ve ince detay gereken prototiplerde öne çıkar. Büyük, yük taşıyan veya yüksek ısıya maruz kalan fabrika parçalarında ise malzeme seçimi ve test planı yapılmadan nihai kullanım iddiası doğru olmaz.',
    ],
    sections: [
      {
        heading: 'OSB firmaları hangi parçaları SLA ile numuneler?',
        paragraphs: [
          'Elektronik muhafaza kapakları, küçük kontrol düğmeleri, konnektör çevresi, sensör tutucu geometrileri, logo ve kabartma içeren sunum modelleri ile kalıp öncesi görsel kontrol parçaları SLA için tipik adaylardır. Özellikle enjeksiyon kalıbına geçmeden önce yüzey ve montaj kararını fiziksel parçada görmek, pahalı revizyonların daha erken fark edilmesine yardımcı olabilir.',
        ],
        bullets: [
          'Elektronik kutu, kapak ve panel maketi',
          'Küçük bağlantı, braket ve adaptör geometrisi',
          'Ergonomi ve tutuş kontrolü için düğme veya kumanda modeli',
          'Fuar ve müşteri sunumu için ölçekli ürün numunesi',
          'Kalıp öncesi görünüş, boşluk ve montaj kontrolü',
        ],
      },
      {
        heading: 'Teknik dosyada hangi bilgiler olmalı?',
        paragraphs: [
          'Baskıya hazır, su geçirmez bir katı model en sağlıklı başlangıçtır. STL/3MF yanında kritik ölçülerin ayrı bir teknik çizim veya notla belirtilmesi faydalıdır. “Parça genel olarak 40 mm” bilgisi yerine geçme deliği, yatak yüzeyi, duvar kalınlığı ve montaj boşluğu gibi kontrol edilecek ölçüler işaretlenmelidir.',
          'STEP gibi CAD formatları doğrudan baskı formatı değildir; geometri baskı için uygun bir ağa dönüştürülürken tolerans ve yüzey kalitesi kararları verilir. Bu nedenle revizyon numarası, birim bilgisi ve ölçek teyidi dosya adıyla birlikte paylaşılmalıdır.',
        ],
      },
      {
        heading: 'Prototip ile nihai üretim parçasını ayırın',
        paragraphs: [
          'Standart reçine, görsel numune ve ölçü kontrolünde başarılı olabilir; fakat sürekli titreşim, darbe, UV, ısı veya kimyasal temas olan bir hatta kullanıma kendiliğinden uygun sayılmaz. Tough/ABS-like veya özel teknik reçineler daha dayanıklı seçenekler sunabilir, ancak malzeme veri sayfası ve gerçek koşul testi yine gereklidir.',
          'İş güvenliği açısından kritik, yük taşıyan ya da makine koruması görevi gören bir parçanın uygunluğu yalnızca baskının tamamlanmasıyla doğrulanmış olmaz. Böyle bir talep varsa tasarım sorumlusu, malzeme gereksinimi ve kabul testi baştan belirlenmelidir.',
        ],
        note: 'SLA prototip karar hızlandırır; mühendislik doğrulamasının ve saha testinin yerini tutmaz.',
      },
      {
        heading: 'Manisa OSB’den teklif isterken kısa kontrol listesi',
        paragraphs: [
          'Satın alma ya da Ar-Ge ekibi ilk mesajda parça adını, adetleri, hedef tarihi ve kullanım amacını yazarsa değerlendirme daha net ilerler. Gizli tasarımlar için dosya paylaşım yöntemi ayrıca konuşulabilir. İlk numune onaylanmadan çoklu üretime geçmemek; ölçü, montaj ve yüzey beklentisini numune üzerinden kilitlemek en güvenli akıştır.',
        ],
        bullets: [
          'Revizyon kodu ve ölçü birimi belli dosya',
          'Kritik toleransların işaretlendiği teknik not',
          'Malzemenin maruz kalacağı ısı, darbe ve kimyasal bilgisi',
          'Numune adedi ile olası devam adedi',
          'Boyama, diş açma veya montaj gibi son işlem beklentisi',
        ],
      },
    ],
    faqs: [
      {
        question: 'SLA baskı enjeksiyon kalıbı öncesi numune için uygun mu?',
        answer:
          'Küçük geometrilerde görünüş, montaj ve ergonomi kontrolü için uygundur. Nihai malzemenin mekanik davranışını birebir temsil etmeyebilir; test amacı teklif aşamasında belirtilmelidir.',
      },
      {
        question: 'Teknik reçine nihai makine parçası olarak kullanılabilir mi?',
        answer:
          'Bazı düşük riskli uygulamalar mümkün olabilir; karar malzeme veri sayfası, tasarım, yük, ısı, kimyasal temas ve saha testiyle verilmelidir. İş güvenliği kritik parçalar ayrıca doğrulanmalıdır.',
      },
      {
        question: 'Tek adet endüstriyel prototip üretilebilir mi?',
        answer:
          'Evet, tek numune veya küçük doğrulama serisi SLA’nın tipik kullanım biçimlerindendir. Adet, ölçü ve dosya incelendikten sonra üretim planı belirlenir.',
      },
    ],
  },
  {
    slug: 'kirtasiyeler-icin-toptan-3d-baski-figur',
    title: 'Kırtasiyeler İçin Toptan 3D Baskı Figür ve Kasa Önü Ürün Fikirleri',
    seoTitle: 'Kırtasiyelere Toptan 3D Baskı Figür | Manisa',
    description:
      'Manisa’daki kırtasiyeler için düşük adetle denenebilen özgün 3D baskı figür, masaüstü dekor ve kişiselleştirilmiş ürün fikirleri; lisans ve numune rehberi.',
    excerpt:
      'Rafı dolduran büyük stok yerine, önce küçük bir ürün grubu ve numune siparişiyle talebi ölçmek daha sağlıklı.',
    category: 'Kırtasiye & Toptan',
    audience: 'Kırtasiye & Mağaza',
    published: '2026-08-12',
    updated: '2026-08-12',
    readTime: '6 dk',
    image: '/blog/kirtasiye-toptan-figur.webp',
    imageAlt: 'Kırtasiye rafı için özgün baykuş robot ve dinozor 3D baskı mini figürler',
    keywords: ['toptan 3D baskı figür', 'kırtasiye ürünleri Manisa', 'kasa önü hediyelik', 'kişiye özel masaüstü ürün'],
    intro: [
      'Kırtasiyede yeni bir ürün grubunu denemenin en büyük riski, neyin satacağını bilmeden yüksek stok yapmaktır. SLA reçine 3D baskı; özgün mini figür, masaüstü dekor, isimlik ve temalı küçük koleksiyonları düşük adetli numunelerle test etmeyi mümkün kılar. Böylece mağaza, müşteri tepkisine göre model ve renk seçimini güncelleyebilir.',
      'Buradaki önemli nokta yalnızca “sevimli bir şey basalım” demek değildir. Ürünün hedef kitlesi, perakende fiyatı, raf alanı, paketleme biçimi ve tasarım lisansı birlikte planlanmalıdır.',
    ],
    sections: [
      {
        heading: 'Kırtasiye rafında hangi 3D baskı ürünler denenebilir?',
        paragraphs: [
          'Kasa önünde kolay fark edilen, elde incelenebilen ve hediye kararı hızlı verilen küçük ürünler daha rahat test edilir. Manisa temalı soyut masaüstü objeleri, özgün hayvan ve robot figürleri, öğretmen masası isimlikleri, sınıf veya kulüp logolu kurumsal çalışmalar ve sınırlı sayıda koleksiyon serileri başlangıç fikirleri olabilir.',
        ],
        bullets: [
          'Özgün baykuş, dinozor, robot ve geometrik mini figürler',
          'İsimli masaüstü dekor ve kalemlik aksesuarı',
          'Okul kulübü veya etkinlik için izinli kurumsal hatıra',
          'Boyasız hobi figürü ve yetişkinlere yönelik boyama seti',
          'Mevsimsel, mezuniyet veya öğretmenler günü koleksiyonu',
        ],
      },
      {
        heading: 'Önce numune, sonra raf siparişi',
        paragraphs: [
          'Tek modelden yüksek adet yerine üç veya dört tasarımdan küçük numune grubu oluşturmak, gerçek mağaza talebini daha iyi gösterir. Hangi tasarımın elde daha çok incelendiği, hangi renklerin sorulduğu ve müşterinin kabul ettiği fiyat aralığı not edilerek ikinci sipariş veriye göre şekillendirilebilir.',
          'Toptan fiyat konuşulurken yalnızca adet değil; boyut, doluluk, boya işçiliği, paketleme ve aynı üretim tablasında kaç parçanın yerleşebildiği değerlendirilir. Boyasız veya tek renk ürün ile tek tek elde boyanan ürün aynı maliyet yapısına sahip değildir.',
        ],
      },
      {
        heading: 'Telif ve ürün güvenliği sınırını baştan çizin',
        paragraphs: [
          'Ünlü film, oyun, spor kulübü ya da çizgi karakterlerinin internette STL dosyasının bulunması, o figürün ticari olarak basılıp satılabileceği anlamına gelmez. Kırtasiye için sürdürülebilir ürün grubu; özgün tasarım, açık ticari lisans veya hak sahibinden izin üzerine kurulmalıdır. “Ücretsiz indirme” ile “fiziksel baskıyı satma hakkı” aynı şey değildir.',
          'Ürün çocuk oyuncağı olarak pazarlanacaksa yaş grubu, küçük parça riski, malzeme ve oyuncak mevzuatı ayrıca değerlendirilmelidir. Uygunluk doğrulanmadan dekoratif koleksiyon ürününü oyuncak diye etiketlemek doğru değildir.',
        ],
        note: 'MicronForge için güvenli çizgi: özgün figürler, açık ticari izin ve hedef kullanımın net biçimde belirtilmesi.',
      },
      {
        heading: 'Manisa’daki kırtasiyeler teklif isterken ne paylaşmalı?',
        paragraphs: [
          'Mağazanın hedeflediği perakende aralığı, raf ölçüsü, ilk deneme adedi, boyalı veya boyasız tercih ve hedef müşteri grubu üretim kararını belirler. Logo ya da okul adı kullanılacaksa kullanım izni kırtasiye tarafından teyit edilmelidir. Numune onayından sonra renk dağılımı ve paketleme standardı yazılı hale getirilirse tekrar siparişler daha tutarlı olur.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kırtasiye için az adet 3D baskı ürün alınabilir mi?',
        answer:
          'Evet. Yeni ürün grubunda birkaç tasarımlı küçük bir numune serisiyle talebi ölçmek, yüksek stokla başlamaktan daha kontrollüdür.',
      },
      {
        question: 'İnternetten bulunan her figür satılabilir mi?',
        answer:
          'Hayır. Dosyanın lisansı fiziksel baskının ticari satışına açıkça izin vermelidir. Kişisel kullanım ve ticari kullanım hakları ayrıdır; tanınmış karakterlerde ayrıca marka ve telif hakları bulunur.',
      },
      {
        question: '3D baskı figür oyuncak olarak satılabilir mi?',
        answer:
          'Oyuncak olarak pazarlanacak ürünlerde ilgili güvenlik ve uygunluk gereklilikleri ayrıca değerlendirilmelidir. Doğrulanmamış ürün dekoratif koleksiyon objesi olarak dahi doğru yaş ve kullanım uyarılarıyla sunulmalıdır.',
      },
    ],
  },
  {
    slug: 'manisa-kisiye-ozel-figur-fotograftan-3d-baski',
    title: 'Manisa’da Fotoğraftan Kişiye Özel Figür Nasıl Hazırlanır?',
    seoTitle: 'Manisa Kişiye Özel Figür | Fotoğraftan 3D Baskı',
    description:
      'Fotoğraftan kişiye özel 3D figür siparişinde görsel seçimi, model onayı, boyut, SLA reçine baskı ve boyama süreci için pratik rehber.',
    excerpt:
      'İyi bir kişiye özel figür, yalnızca yüz benzerliği değil; duruşu, kıyafeti ve hikâyeyi taşıyan küçük ayrıntıları da yakalar.',
    category: 'Kişiye Özel',
    audience: 'Hediye & Koleksiyon',
    published: '2026-08-12',
    updated: '2026-08-12',
    readTime: '6 dk',
    image: '/blog/kisiye-ozel-figur.webp',
    imageAlt: 'Fotoğraftan hazırlanmış kişiye özel çift figürü ve sanatçı çalışma masası',
    keywords: ['Manisa kişiye özel figür', 'fotoğraftan 3D figür', 'kişiye özel heykel', 'reçine figür baskı'],
    intro: [
      'Doğum günü, yıldönümü, mezuniyet ya da masaüstü hatırası için fotoğraftan 3D figür arayanların ilk sorusu genellikle “birebir benzer mi?” olur. Sonucu belirleyen yalnızca yazıcı çözünürlüğü değildir. Fotoğraf kalitesi, seçilen stil, modelleme onayı, figür boyu ve boyama seviyesi birlikte çalışır.',
      'SLA fotopolimer reçine baskı; saç, kıyafet kıvrımı, aksesuar ve yüz ifadesi gibi küçük detayları temiz biçimde üretmeye uygundur. Ancak fotoğrafı tek tuşla kusursuz heykele çevirmek yerine, beklentiyi doğru tanımlayan bir modelleme süreci gerekir.',
    ],
    sections: [
      {
        heading: 'Hangi fotoğrafları göndermelisiniz?',
        paragraphs: [
          'Önden çekilmiş tek bir selfie başlangıç olabilir ama başın ve saçın tüm formunu anlatmaz. Önden, sağdan, soldan ve mümkünse arkadan çekilmiş; filtresiz, gölgesiz ve güncel fotoğraflar daha iyi referans sağlar. Figürde kullanılacak kıyafet farklıysa onu ayrıca gösteren bir görsel ekleyin.',
        ],
        bullets: [
          'Yüzü kapatmayan, net ve filtresiz ön görünüş',
          'Saç ve profil için iki yan görünüş',
          'İstenen kıyafet ve aksesuarın tam boy fotoğrafı',
          'Duruşu anlatan örnek poz',
          'Kaideye eklenecek isim veya kısa tarih bilgisi',
        ],
      },
      {
        heading: 'Gerçekçi, stilize veya karikatürize: önce dili seçin',
        paragraphs: [
          'Küçük ölçekte tamamen gerçekçi yüz, fotoğraftaki kadar ayrıntılı görünmeyebilir. Hafif stilize figürler belirgin saç, kıyafet ve aksesuarlarla kişiyi daha rahat çağrıştırabilir. Karikatürize çalışmada kafa oranı büyütülerek yüz ifadesi öne çıkarılır. Sipariş öncesi “birebir portre” ile “sevimli stilize figür” beklentisi net ayrılmalıdır.',
          'Model onayı aşamasında yüz, saç, kıyafet, poz ve kaide birlikte kontrol edilmelidir. Baskı tamamlandıktan sonra dijital modeldeki bir ayrıntıyı değiştirmek, çoğu zaman yeniden üretim gerektirir.',
        ],
      },
      {
        heading: 'Boyut ve boyama sonucu nasıl etkiler?',
        paragraphs: [
          'Figür küçüldükçe yüzdeki ve aksesuardaki detayların fiziksel karşılığı azalır. Daha büyük figür, ayrıntı için alan sağlar fakat reçine miktarı ve boyama süresi artar. Tek renk, astarlı ve elde boyalı teslim seçeneklerinin işçilikleri birbirinden farklıdır.',
          'Elde boyamada renk referansı olarak ekran görüntüsü yerine gün ışığında çekilmiş fotoğraflar daha sağlıklıdır. Kumaş deseni, göz rengi ve küçük aksesuarlar için “yakın ton” ile “ayrıntılı portre boyaması” kapsamı önceden konuşulmalıdır.',
        ],
      },
      {
        heading: 'Sipariş akışı nasıl ilerler?',
        paragraphs: [
          'Önce fotoğraflar, istenen boy, stil ve teslim biçimi paylaşılır. Modelleme kapsamı netleşince dijital ön izleme hazırlanır ve onaylanan sürüm baskıya alınır. Baskı yıkanır, UV ile kürlenir, destek izleri temizlenir ve seçilen yüzey işlemi uygulanır. Kargo gerekiyorsa ince parçalar ayrıca korunur.',
        ],
        note: 'Fotoğraftan figür kişisel veri içerir. Yalnızca paylaşmaya yetkili olduğunuz kişilerin görsellerini gönderin; üçüncü kişilerin fotoğraflarını izinsiz kullanmayın.',
      },
    ],
    faqs: [
      {
        question: 'Tek fotoğrafla kişiye özel figür yapılabilir mi?',
        answer:
          'Başlangıç yapılabilir fakat yan ve arka form için ek fotoğraflar sonucu iyileştirir. En az önden ve iki yandan net referans önerilir.',
      },
      {
        question: 'Figür baskıdan önce görülebilir mi?',
        answer:
          'Modelleme içeren işlerde dijital ön izleme üzerinden poz, kıyafet ve genel benzerlik kontrolü yapılabilir. Onay kapsamı teklifte netleştirilmelidir.',
      },
      {
        question: 'Kişiye özel figür boyalı teslim edilir mi?',
        answer:
          'Tek renk, astarlı veya boyalı teslim seçenekleri işin kapsamına göre değerlendirilebilir. Ayrıntılı el boyaması ayrı işçilik ve süre gerektirir.',
      },
    ],
  },
  {
    slug: 'manisa-mimari-maket-sla-3d-baski',
    title: 'Manisa’da Mimari Maket İçin SLA 3D Baskı: Ölçek ve Detay Rehberi',
    seoTitle: 'Manisa Mimari Maket 3D Baskı | SLA Ölçekli Model',
    description:
      'Manisa’da mimari maket için SLA reçine 3D baskı kullanırken ölçek, duvar kalınlığı, cephe detayı, dosya hazırlığı ve parçalama kararları.',
    excerpt:
      'Cephe, pencere, korkuluk ve küçük kent mobilyalarında netlik; doğru ölçek ve baskıya uygun dosyayla başlar.',
    category: 'Mimari Maket',
    audience: 'Mimar & Öğrenci',
    published: '2026-08-12',
    updated: '2026-08-12',
    readTime: '6 dk',
    image: '/blog/mimari-maket.webp',
    imageAlt: 'SLA reçineyle üretilmiş modern endüstriyel tesis mimari maketi',
    keywords: ['Manisa mimari maket', 'mimari maket 3D baskı', 'SLA maket', 'ölçekli bina maketi'],
    intro: [
      'Mimari makette iyi görünen bir dijital model, her zaman aynı biçimde basılamaz. Gerçek binada ince görünen korkuluk, 1/200 ölçekte fiziksel olarak üretilemeyecek kadar narin kalabilir; cam yüzeyler kapalı hacme dönüşebilir. SLA reçine baskı ince cephe ve kent mobilyası detaylarında avantaj sağlar, fakat modelin hedef ölçeğe göre sadeleştirilmesi gerekir.',
      'Manisa’daki mimarlık öğrencileri, ofisler ve sanayi tesisi sunumu hazırlayan ekipler için en önemli karar; tüm yapıyı tek parça basmak mı, yoksa cephe ve detayları ayrı üretmek mi sorusudur.',
    ],
    sections: [
      {
        heading: 'Ölçek küçüldükçe detayları yeniden tasarlayın',
        paragraphs: [
          '1/100 ölçekte okunabilen bir doğrama, 1/500 ölçekte yalnızca yüzey çizgisi olarak temsil edilmelidir. Korkuluk, saçak, kolon ve pencere kayıtları gerçek ölçünün düz küçültülmesiyle değil, makette görünür ve sağlam kalacak minimum kalınlıkla ele alınır. Bu yaklaşım projeyi bozmak değil, fiziksel ölçekte okunabilir hale getirmektir.',
        ],
        bullets: [
          'Modelin gerçek ölçü birimini ve hedef maket ölçeğini yazın',
          'Kapalı, çakışmasız ve baskıya uygun katı geometri hazırlayın',
          'Cam, duvar ve döşeme yüzeylerine fiziksel kalınlık verin',
          'Aşırı ince korkuluk ve doğramaları ölçeğe göre güçlendirin',
          'Baskı alanını aşan yapıları mantıklı birleşim noktalarından bölün',
        ],
      },
      {
        heading: 'SLA baskıda en çok hangi mimari parçalar avantaj sağlar?',
        paragraphs: [
          'Cephe modülleri, pencere ve kapı çevreleri, süsleme detayları, merdiven, küçük mobilya, araç, insan ölçeği ve özel kent mobilyaları SLA’nın detay gücünden yararlanır. Büyük kütlelerde ise tamamını yoğun reçineyle üretmek yerine kabuk tasarım, iç boşaltma veya farklı üretim yöntemleriyle hibrit maket düşünülebilir.',
          'Endüstriyel tesis maketlerinde çatı ekipmanı, yükleme kapısı, boru geçişi ve kontrollü cephe ritmi sunumun anlaşılmasını kolaylaştırır. Her teknik ayrıntıyı göstermek yerine karar vericinin görmesi gereken unsurları öne çıkarmak daha etkili bir model üretir.',
        ],
      },
      {
        heading: 'Dosya tesliminden önce kontrol',
        paragraphs: [
          'SketchUp, Revit, Rhino veya benzeri yazılımlardan alınan model, çoğu zaman görselleştirme için hazırlanmıştır. İç içe yüzeyler, açık kenarlar ve sıfır kalınlıklı elemanlar baskıda sorun çıkarabilir. Dışa aktarılan STL/OBJ dosyasının birimi, yüzey yönleri ve kapalı hacimleri kontrol edilmelidir.',
          'Teslim tarihi yaklaşmış öğrenci projelerinde son geceye bırakılan dosya düzeltmeleri baskı süresinden daha uzun sürebilir. Önce küçük bir cephe veya kritik birleşim numunesi almak, büyük parçadan önce ölçek kararını doğrular.',
        ],
      },
      {
        heading: 'Teklifte hangi bilgileri yazın?',
        paragraphs: [
          'Hedef ölçek, taban ölçüsü, parça sayısı, renk, teslim biçimi ve son tarih birlikte paylaşılmalıdır. Modelde hangi bölgelerin mutlaka görünmesi gerektiği ayrıca belirtilirse sadeleştirme kararları daha doğru alınır. Yalnızca ekran görüntüsü üzerinden kesin fiyat yerine, üretilecek geometri incelendikten sonra teklif almak gerekir.',
        ],
        note: 'Acil maket işinde en önemli bilgi “yarın lazım” değil; baskıya hazır dosya, doğru ölçek ve mutlaka korunacak detayların listesidir.',
      },
    ],
    faqs: [
      {
        question: 'Mimari maketin tamamı SLA reçineyle basılır mı?',
        answer:
          'Basılabilir, ancak büyük kütlelerde maliyet ve ağırlık nedeniyle kabuk tasarım, parçalı üretim veya hibrit yöntem daha verimli olabilir. Projenin boyutuna göre karar verilir.',
      },
      {
        question: 'Revit veya SketchUp dosyası doğrudan basılır mı?',
        answer:
          'Genellikle önce baskıya uygun kapalı geometriye dönüştürülmesi gerekir. Açık yüzeyler, sıfır kalınlıklar, ölçek ve çakışmalar kontrol edilir.',
      },
      {
        question: '1/200 ve 1/500 makette detaylar korunur mu?',
        answer:
          'Detaylar hedef ölçeğe göre sadeleştirilip bazı ince elemanlar güçlendirilirse okunabilirlik korunabilir. Gerçek modelin yalnızca küçültülmesi çoğu zaman yeterli değildir.',
      },
    ],
  },
  {
    slug: 'sla-recineli-baski-mi-fdm-mi',
    title: 'SLA Reçine Baskı mı FDM mi? Figür ve Prototip İçin Net Karşılaştırma',
    seoTitle: 'SLA Reçine Baskı mı FDM mi? | 3D Baskı Karşılaştırma',
    description:
      'Figür, mimari maket ve endüstriyel prototipte SLA reçine ile FDM 3D baskı arasındaki yüzey, dayanım, boyut, maliyet ve kullanım farkları.',
    excerpt:
      'En iyi teknoloji diye tek bir cevap yok: ince yüzey detayı ile büyük ve ekonomik parça aynı üretim kararını istemez.',
    category: 'Teknik Rehber',
    audience: 'Karar Aşaması',
    published: '2026-08-12',
    updated: '2026-12-28',
    readTime: '7 dk',
    image: '/blog/sla-fdm-karsilastirma.webp',
    imageAlt: 'Aynı şövalye miğferinin pürüzsüz SLA reçine ve katmanlı FDM baskı karşılaştırması',
    keywords: ['SLA mı FDM mi', 'reçine baskı farkı', 'figür için 3D baskı', 'prototip baskı seçimi'],
    intro: [
      '3D baskı teklifi isteyenlerin sık sorduğu “SLA mı FDM mi daha iyi?” sorusu, kullanım amacı bilinmeden cevaplanamaz. SLA fotopolimer reçine baskı ince yüzey ve küçük detayda öne çıkarken FDM termoplastik filamentle daha büyük, basit ve bazı işlevsel parçaları ekonomik üretebilir. Aynı parçanın iki teknolojiyle görüntüsü, dayanımı ve maliyeti farklı olur.',
      'MicronForge ağırlıkla SLA reçine baskı yapar; aşağıdaki karşılaştırma her işi reçineye yönlendirmek için değil, reçinenin gerçekten değer kattığı işleri ayırmak için hazırlanmıştır.',
    ],
    sections: [
      {
        heading: 'Yüzey ve küçük detay: SLA öne çıkar',
        paragraphs: [
          'SLA/MSLA baskıda her katman ışıkla kürlenen sıvı fotopolimerden oluşur. İnce kabartma, yüz ifadesi, doku, yazı ve küçük delikler daha temiz üretilebilir. Figür, minyatür, kuyumculuk benzeri numune, mimari cephe ve sunum prototipinde bu fark gözle görülür.',
          'FDM’de eriyen filament nozül üzerinden çizgiler halinde serilir. İyi ayarlı bir makinede başarılı yüzey alınabilir; yine de küçük figür yüzleri ve çok ince dokularda katman izleri daha belirgin olabilir. Büyük dekor veya düz mekanik gövdede ise bu fark her zaman kritik değildir.',
        ],
      },
      {
        heading: 'Boyut, maliyet ve üretim yaklaşımı',
        paragraphs: [
          'Büyük ve hacimli bir parçayı tamamen reçineyle üretmek malzeme ve ağırlık açısından verimsiz olabilir. FDM, geniş hacimli muhafaza, şablon ve basit gövdelerde çoğu zaman avantajlıdır. SLA’da parça içi boşaltma ve drenaj delikleriyle malzeme azaltılabilir; ancak her geometri buna uygun değildir.',
          'Küçük ve detaylı parçaların aynı tablaya çoklu yerleşimi SLA’da adet verimliliği sağlayabilir. Bu yüzden “reçine her zaman pahalıdır” veya “filament her zaman ucuzdur” şeklinde genel bir kural yerine parça hacmi, yönlendirme, destek ve son işlem birlikte hesaplanmalıdır.',
        ],
      },
      {
        heading: 'Dayanım tek kelimeyle ölçülmez',
        paragraphs: [
          'FDM’de PLA, PETG, ABS/ASA, naylon gibi farklı termoplastikler; SLA’da standart, tough, esnek, yüksek sıcaklık ve benzeri reçine sınıfları vardır. Darbe, esneme, ısı, UV ve kimyasal dayanım değerleri malzeme ailesine göre değişir. Teknolojinin adını bilmek, parçanın saha davranışını tek başına açıklamaz.',
          'Katman yönü iki yöntemde de mekanik davranışı etkiler. Vida, tırnak, ince pim ve geçme yüzeyleri tasarlanırken malzemenin kırılma ve esneme karakteri hesaba katılmalıdır. İş güvenliği kritik kullanımda üretici veri sayfası ve gerçek koşul testi gerekir.',
        ],
      },
      {
        heading: 'Hangi iş için hangisini seçmelisiniz?',
        bullets: [
          'Küçük figür, minyatür ve yüz detayı: çoğunlukla SLA',
          'İnce cephe, kabartma ve sunum numunesi: çoğunlukla SLA',
          'Büyük, basit ve ekonomik gövde: çoğunlukla FDM',
          'Çalışan prototip: malzeme ve yük koşuluna göre karar',
          'Yüksek ısı veya kimyasal ortam: veri sayfası ve test olmadan karar verilmez',
          'Kalıp öncesi görsel kontrol: detay ihtiyacına göre SLA güçlü bir aday',
        ],
        paragraphs: [
          'Karar verirken ilk soru “hangi yazıcı?” değil, “bu parçada neyi doğrulamak istiyorum?” olmalıdır. Görünüş, küçük detay ve temiz yüzey öncelikliyse SLA; büyük hacim, basit form veya belirli termoplastik ihtiyacı öndeyse FDM daha mantıklı olabilir.',
        ],
        note: 'MicronForge iki yöntemle de basıyor: ince detay isteyen işler reçineyle, renkli ve boyasız işler [FDM baskıyla](/fdm-baski). Hangisinin uygun olduğunu parçanın kullanım amacı belirler.',
      },
    ],
    faqs: [
      {
        question: 'Figür baskısı için SLA mı FDM mi?',
        answer:
          'Küçük yüz, doku ve aksesuar ayrıntıları önemliyse SLA reçine çoğunlukla daha temiz sonuç verir. Çok büyük ve düşük detaylı dekorlarda FDM ekonomik olabilir.',
      },
      {
        question: 'SLA reçine baskı FDM’den daha mı dayanıklı?',
        answer:
          'Genel bir üstünlük yoktur. Dayanım seçilen reçine veya termoplastiğe, geometriye, katman yönüne ve yük koşuluna bağlıdır.',
      },
      {
        question: 'Endüstriyel prototipte hangi teknoloji seçilir?',
        answer:
          'Görsel ve hassas küçük detay kontrolünde SLA; büyük hacim veya belirli termoplastik gereksiniminde FDM tercih edilebilir. İşlevsel test için gerçek yük, ısı ve kimyasal koşullar belirtilmelidir.',
      },
    ],
  },
  {
    slug: 'sevgililer-gunu-cift-figuru',
    title: 'Sevgililer Günü için Çift Figürü: Ne Zaman Başlamalı, Ne Göndermeli?',
    linkedinBaslik: 'Sevgililer Günü için çift figürü: ocakta başlayın',
    seoTitle: 'Sevgililer Günü Çift Figürü | Kişiye Özel 3D Baskı Hediye',
    description:
      'Sevgililer Günü için fotoğraftan çift figürü yaptırmak isteyenlere hafta hafta takvim, fotoğraf listesi, sağlam pozlar ve kaide yazısı önerileri.',
    excerpt:
      '14 Şubat’a yetişecek bir çift figürü için takvimi sondan başa kurun: hangi hafta ne yapılır, hangi fotoğraflar gerekir, hangi pozlar sağlam durur.',
    category: 'Hediye',
    audience: 'Hediye & Koleksiyon',
    published: '2026-12-24',
    updated: '2026-12-24',
    readTime: '4 dk',
    image: '/blog/sevgililer-gunu-cift-figuru.jpg',
    imageAlt: 'Atölyede basılıp boyanmış figürler: rafta yan yana duran bir kız ve bir erkek figürü, iki yanında çimenli kaidede oturan figürler',
    keywords: ['sevgililer günü çift figürü', 'kişiye özel çift figürü', 'fotoğraftan çift figürü', 'sevgililer günü 3D baskı hediye'],
    intro: [
      '14 Şubat 2027 pazar gününe denk geliyor. Atölye pazartesiden cumartesiye açık olduğu için elden teslimde son gün 13 Şubat cumartesi. Fotoğraftan hazırlanan bir çift figüründe modelleme, onay, baskı ve boya arka arkaya gelir. Takvimi sondan başa doğru kurmak bu yüzden işinizi kolaylaştırır.',
      'Bu yazıda hangi hafta ne yapacağınızı, hangi fotoğrafları göndereceğinizi ve hangi pozların küçük ölçekte sağlam durduğunu bulacaksınız. Hizmetin kendisi için [fotoğraftan kişiye özel figür](/kisiye-ozel-figur) sayfasına bakabilirsiniz.',
    ],
    sections: [
      {
        heading: 'Takvimi 14 Şubat’tan geriye doğru kurun',
        paragraphs: [
          'Baskı ve kürleme 6-24 saat sürer. Zamanın çoğunu modelleme, sizin onayınız ve boya alır. Bu adımların süresi işe göre değiştiği için teklifte ayrıca yazıyoruz. Aşağıdaki plan, rahat ilerlemek isteyenler için bir öneri.',
        ],
        bullets: [
          '4-16 Ocak: Fotoğrafları seçin, pozu ve boyu kararlaştırın, teklif isteyin.',
          '18-30 Ocak: Dijital ön izlemeye bakın, düzeltmelerinizi yazın, modeli onaylayın.',
          '1-6 Şubat: Baskı, kürleme ve yüzey işlemi.',
          '8-13 Şubat: Manisa ve İzmir’de elden teslim. Kargoyla gidecekse haftanın ilk günlerini hedefleyin.',
        ],
        note: 'Tarihiniz daha yakınsa ilk mesajda yazın. Planı ona göre konuşuruz.',
      },
      {
        heading: 'İki kişi için hangi fotoğraflar gerekir?',
        paragraphs: [
          'Çift figüründe her yüz ayrı modellenir. Birlikte çekilmiş tek bir kare pozu iyi anlatır, yüzlerin yandan nasıl göründüğünü anlatmaz. Bu yüzden iki kişinin fotoğraflarını ayrı ayrı toplayın.',
        ],
        bullets: [
          'Her kişi için önden, net ve filtresiz bir yüz fotoğrafı',
          'Her kişi için en az bir yan görünüş',
          'Boy farkını gösteren, ayakta çekilmiş ortak bir kare',
          'Figürde giyilecek kıyafetlerin tam boy fotoğrafı',
          'Gözlük, sakal ya da takı gibi görünmesini istediğiniz ayrıntıların yakın çekimi',
        ],
        note: 'Sürpriz hazırlıyorsanız fotoğrafları paylaşma hakkınız olduğundan emin olun. Gönderdiklerinizi yalnızca sizin figürünüz için kullanıyoruz.',
      },
      {
        heading: 'Küçük ölçekte sağlam duran pozlar',
        paragraphs: [
          'Çift figürü bizim ölçülerimizde 5-10 cm bandına girer. Standart reçine ince ayrıntıyı iyi gösterir, darbeye karşı ise hassastır. Kırılma en çok ince ve boşta kalan parçalarda olur. Pozu seçerken iki gövdenin birbirine nerede değdiğine bakın.',
        ],
        bullets: [
          'Yan yana, omuzları ya da kolları değen duruş: iki gövde birbirini destekler.',
          'Bir banka ya da basamağa oturan çift: taban genişler, figür daha dengeli durur.',
          'El ele duruş: eller gövdeye yakın tutulursa daha sağlam olur.',
          'Havada kalan kol, uçuşan atkı, ince çiçek sapı: yapılabilir, ama kalınlaştırmak gerekebilir.',
        ],
        note: 'Evcil hayvanınız da sahnede olsun istiyorsanız onun fotoğrafını baştan gönderin.',
      },
      {
        heading: 'Kaideye ne yazılır?',
        paragraphs: [
          'Kaide, figürün hikâyesini taşıyan yerdir. İki isim, bir tarih ya da tanıştığınız şehrin adı yeter. Uzun cümleler bu ölçekte okunmaz.',
          'Mağazadaki [chibi sette](/magaza/chibi-set) her kaidenin önünde bir baş harf plakası var. Aynı fikri iki baş harfle çift figüründe de kullanabilirsiniz.',
        ],
      },
      {
        heading: 'Boyasız mı, boyalı mı?',
        paragraphs: [
          'Standart teslim boyasızdır: parça yıkanır, UV ile kürlenir, destekleri temizlenir. Tek renk bir figür küçük bir heykel gibi durur ve takvimi kısaltır. Astarlı teslim ek ücretlidir, boyalı teslim işe göre ayrıca konuşulur.',
          'Boyalı işlerin nasıl göründüğüne [mağazadaki figürlerden](/magaza) bakabilirsiniz. Boya istiyorsanız kıyafet ve saç rengi için gün ışığında çekilmiş fotoğraf gönderin. Stil seçimi ve model onayı için [fotoğraftan figür rehberini](/blog/manisa-kisiye-ozel-figur-fotograftan-3d-baski) okuyabilirsiniz.',
        ],
      },
      {
        heading: 'Fiyatı ne belirler?',
        paragraphs: [
          'Figürün boyu, iki yüzün modellenmesi, kaide ve yüzey işlemi fiyatı belirler. Sabit bir liste yok. Fotoğrafları WhatsApp’tan gönderirseniz çalışma saatlerinde yaklaşık 30 dakika içinde tahmini fiyat ve süreyi yazarız. Kesin fiyat, ön izleme onaylandıktan sonra belli olur. Ölçü bantları [3D baskı fiyatları](/3d-baski-fiyatlari) sayfasında.',
        ],
      },
      {
        heading: 'Teklif isterken ne yazmalı?',
        paragraphs: [
          'İlk mesajda birkaç bilgi olursa fiyatı ve süreyi daha çabuk çıkarırız. Aşağıdaki satırları kopyalayıp kendi bilgilerinizle doldurabilirsiniz.',
        ],
        bullets: [
          'Ne: Yan yana duran çift figürü, tek kaide',
          'Boy: Yaklaşık 8 cm',
          'Yüzey: Boyasız ya da boyalı',
          'Kaide yazısı: İki isim ve bir tarih',
          'Teslim: Hangi gün, elden mi kargoyla mı',
          'Ek: Kişi başına bir ön, bir yan fotoğraf',
        ],
        note: 'Mesajı WhatsApp’tan ya da [teklif formundan](/#order) gönderebilirsiniz. Karar vermediğiniz satırları boş bırakın, birlikte netleştirelim.',
      },
      {
        heading: 'Hediyeyi verdikten sonra',
        paragraphs: [
          'Figürü doğrudan güneş alan bir pencere kenarına koymayın. Reçine uzun süre güneşte kalınca sararabilir ve kırılganlaşabilir. Tozunu yumuşak, kuru bir fırçayla alın. Düşerse kırılabileceği için raf kenarından uzak tutun.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Sevgililer Günü için en geç ne zaman sipariş vermeliyim?',
        answer:
          'Rahat bir takvim için fotoğrafları ocak ayının ilk yarısında gönderin. Modelleme ve boya süresi işe göre değişir, bu yüzden teslim tarihini teklifte yazıyoruz.',
      },
      {
        question: 'Birlikte çekilmiş tek fotoğrafla çift figürü yapılır mı?',
        answer:
          'Başlamak için yeter. Her yüz için önden ve yandan birer fotoğraf eklerseniz benzerlik artar.',
      },
      {
        question: 'Figürü baskıdan önce görebilir miyim?',
        answer:
          'Evet. Dijital ön izlemeyi size gönderiyoruz. Yüz, saç, poz ve kaide için onayınızı almadan baskıya geçmiyoruz.',
      },
      {
        question: 'Başka şehre gönderiyor musunuz?',
        answer:
          'Evet. Manisa ve İzmir’de elden teslim ediyoruz, Türkiye’nin geri kalanına kargoyla gönderiyoruz. Kırılgan parçaları buna göre paketliyoruz.',
      },
    ],
  },
]

// Yeniden eskiye: blog sayfası, site haritası, RSS ve ana sayfa bu sırayı kullanır
export const blogPosts = [...yazilar].sort((a, b) => b.published.localeCompare(a.published))

export const getBlogPost = (slug) => blogPosts.find((post) => post.slug === slug)

export const blogPostUrl = (post) => `${SITE_URL}/blog/${post.slug}`

export const blogPostJsonLd = (post) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${blogPostUrl(post)}#article`,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}${post.image}`,
      datePublished: post.published,
      dateModified: post.updated,
      inLanguage: 'tr-TR',
      mainEntityOfPage: blogPostUrl(post),
      author: {
        '@type': 'Organization',
        name: 'MicronForge',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'MicronForge',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/favicon-512.png`,
        },
      },
      about: post.keywords.map((name) => ({ '@type': 'Thing', name })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: blogPostUrl(post) },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: duzMetin(faq.answer) },
      })),
    },
  ],
})

export const blogCollectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'MicronForge 3D Baskı Rehberi',
  description:
    'Manisa’da SLA reçine 3D baskı, figür, mimari maket, kırtasiye ürünleri ve endüstriyel prototip rehberleri.',
  url: `${SITE_URL}/blog`,
  inLanguage: 'tr-TR',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: blogPosts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: blogPostUrl(post),
      name: post.title,
    })),
  },
}
