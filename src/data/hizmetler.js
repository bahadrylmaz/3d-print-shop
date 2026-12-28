// Hizmet sayfaları (/kisiye-ozel-figur, /mimari-maket, /sanayi-prototipi, /fdm-baski, /eklemeli-imalat, /3d-baski-fiyatlari).
// Amaç: "3d baskı manisa", "mimari maket baskı", "fotoğraftan figür" gibi aramalarda ana sayfanın tek başına
// karşılayamadığı sorgulara kendi sayfasını vermek. Metinler docs/tasarim/METIN.md'deki doğrulanmış bilgilerden
// (ölçüler, süreler, reçineler, politikalar) yazıldı; yeni sayı ya da söz eklerken önce oraya bakın.
// Sayfa: src/pages/HizmetSayfasi.jsx. Ön-render, site haritası: scripts/prerender.mjs. Vercel yönlendirmesi: vercel.json.
// image yatay kapak ve paylaşım görselidir; dikeyGorsel verilirse sayfada kapak yerine o, başlığın sağında durur.
// Kurumsal promosyon sayfası ileride eklenecek (aynı yapıda yeni kayıt yeter).
import { SITE_URL } from './blogPosts'

export const HIZMET_JSONLD_ID = 'hizmet-jsonld'

export const hizmetler = [
  {
    slug: 'kisiye-ozel-figur',
    kisaAd: 'Kişiye özel figür',
    hizmetTuru: 'Fotoğraftan kişiye özel 3D figür baskısı',
    seoTitle: 'Fotoğraftan Kişiye Özel 3D Figür Manisa | MicronForge',
    description:
      'Fotoğrafınızdan kişiye özel 3D figür basıyoruz. Baskıdan önce dijital ön izlemeyi onayınıza sunuyoruz. Manisa ve İzmir’e elden, Türkiye’ye kargo.',
    baslik: 'Fotoğraftan',
    vurgu: 'kişiye özel figür',
    giris:
      'Bir fotoğraftan yola çıkıp modeli biz hazırlıyoruz. Yüz, saç, poz ve kaide onayınızdan sonra baskıya geçiyoruz.',
    image: '/blog/kisiye-ozel-figur.webp',
    imageAlt: 'Fotoğraftan hazırlanmış kişiye özel çift figürü ve sanatçı çalışma masası',
    bilgiler: [
      { etiket: 'Başlangıç', deger: 'Bir fotoğraf ya da çizim' },
      { etiket: 'Onay', deger: 'Dijital ön izleme' },
      { etiket: 'Katman', deger: '25 mikron' },
      { etiket: 'Baskı ve kürleme', deger: '6-24 saat' },
      { etiket: 'Teslim', deger: 'Boyasız, astarlı ya da boyalı' },
    ],
    bolumler: [
      {
        baslik: 'Fotoğraftan baskıya dört adım',
        paragraflar: ['Onayınız olmadan yazıcıyı çalıştırmıyoruz.'],
        maddeler: [
          'Fotoğraf: Net bir fotoğrafı WhatsApp’tan ya da teklif formundan gönderin. Farklı açılardan birkaç fotoğraf modeli kolaylaştırır.',
          'Dijital ön izleme: Modeli biz hazırlar, ekran görüntüsünü size göndeririz.',
          'Onayınız: Yüz, saç, poz ve kaide konusunda anlaşmadan baskıya geçmiyoruz.',
          'Baskı: Saturn 4 Ultra 16K yazıcıda 25 mikron katmanla basılır, IPA ile yıkanır, 405 nm UV ile kürlenir.',
        ],
      },
      {
        baslik: 'Neler basıyoruz',
        paragraflar: [
          'Çift figürü, evcil hayvan minyatürü, isimli figür ve yayıncı masa standı basıyoruz.',
          'Doğum günü, yıl dönümü ya da mezuniyet hediyesi için hazırlanabilir. Teslim tarihini ilk mesajda yazarsanız planı ona göre yaparız.',
        ],
      },
      {
        baslik: 'Boyasız, astarlı ya da boyalı',
        paragraflar: [
          'Standart teslim boyasızdır: parça yıkanmış, UV ile kürlenmiş ve destekleri temizlenmiş olur.',
          'İsterseniz astarlı teslim ederiz; astar ek ücretlidir. Boyalı teslim işe göre ayrıca konuşulur.',
        ],
      },
      {
        baslik: 'Ölçü ve fiyat',
        paragraflar: [
          'Fiyatı figürün boyu, yüzey işlemi ve modelleme ihtiyacı belirler. Tek parçada en büyük ölçü 218 × 123 × 250 mm.',
          'Kesin fiyat, ön izleme onaylandıktan sonra belli olur.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'STL dosyam yok. Fotoğraf yeterli mi?',
        cevap:
          'Evet. Fotoğraf, referans görsel ya da el çizimi yeter. Modeli biz hazırlar, baskıdan önce onayınıza sunarız.',
      },
      {
        soru: 'Fiyatı nasıl öğrenirim?',
        cevap:
          'WhatsApp’tan fotoğraf gönderin. Çalışma saatlerinde yaklaşık 30 dakika içinde tahmini fiyat ve süreyi yazarız. Kesin fiyat, ön izleme onaylandıktan sonra belli olur.',
      },
      {
        soru: 'Baskı hatalı çıkarsa ne olur?',
        cevap:
          'Baskı hatası bizden kaynaklanıyorsa parçayı ücretsiz yeniden basarız. Her parçayı paketlemeden önce tek tek kontrol ediyoruz.',
      },
      {
        soru: 'Gönderdiğim fotoğraflar ne olacak?',
        cevap:
          'Yalnızca sizin figürünüz için kullanılır. İzniniz olmadan kimseyle paylaşmıyor, modeli çoğaltmıyoruz.',
      },
    ],
    waMesaj: 'Merhaba, fotoğraftan kişiye özel figür yaptırmak istiyorum.',
    cagri: 'Figür yaptırmak istediğiniz fotoğrafı gönderin. Tahmini fiyatı ve süreyi yazalım.',
    rehber: 'manisa-kisiye-ozel-figur-fotograftan-3d-baski',
  },
  {
    slug: 'mimari-maket',
    kisaAd: 'Mimari maket',
    hizmetTuru: 'Mimari maket parçası 3D baskısı',
    seoTitle: 'Mimari Maket 3D Baskı Manisa ve İzmir | MicronForge',
    description:
      'Maket insanı, ağaç, mobilya ve cephe detayını 1/100, 1/200 ve 1/500 ölçekte basıyoruz. Manisa CBÜ ve İzmir’deki öğrencilere 24-48 saatte ekspres baskı.',
    baslik: 'Mimari maket için',
    vurgu: 'ölçekli parçalar',
    giris:
      'İnsan, ağaç, mobilya, araç, sokak elemanı ve cephe detayı basıyoruz. Jüri döneminde mimarlık öğrencilerine ekspres baskı yapıyoruz.',
    image: '/blog/mimari-maket.webp',
    imageAlt: 'SLA reçineyle üretilmiş modern endüstriyel tesis mimari maketi',
    bilgiler: [
      { etiket: 'Ölçek', deger: '1/100 · 1/200 · 1/500' },
      { etiket: 'Öğrenci ekspres', deger: '24-48 saat' },
      { etiket: 'Katman', deger: '25 mikron' },
      { etiket: 'Tek parça', deger: '218 × 123 × 250 mm' },
      { etiket: 'Teslim', deger: 'Manisa ve İzmir’de elden' },
    ],
    bolumler: [
      {
        baslik: 'Hangi parçaları basıyoruz',
        paragraflar: ['Elle yapması uzun süren ve çok sayıda tekrar eden parçaları reçineden basıyoruz.'],
        maddeler: [
          'İnsan ve araç figürleri',
          'Ağaç ve peyzaj elemanları',
          'Mobilya ve iç mekân donatısı',
          'Sokak elemanları',
          'Cephe detayları ve küçük yapı parçaları',
        ],
      },
      {
        baslik: 'Ölçek ve detay',
        paragraflar: [
          'Standart reçineyle 25 mikron katman kullanıyoruz. 1,70 m boyundaki bir insan 1/100 ölçekte 17 mm, 1/200 ölçekte 8,5 mm, 1/500 ölçekte 3,4 mm olur.',
          'Küçük ölçekte ince parçalar kırılgan olabilir. Dosyanıza bakıp hangi parçanın basılabileceğini söyleriz.',
        ],
      },
      {
        baslik: 'Jüri tarihine göre planlama',
        paragraflar: [
          'Manisa Celal Bayar Üniversitesi ve İzmir’deki mimarlık öğrencilerine jüri dönemlerinde 24-48 saatte ekspres baskı yapıyoruz.',
          'Jüri tarihinizi ilk mesajda yazın. Parça sayısına ve ölçüsüne göre teslim gününü teklifte yazarız.',
        ],
      },
      {
        baslik: 'Dosya ve teslim',
        paragraflar: [
          'STL, OBJ ya da 3MF dosyanızı gönderin. Dosyanız yoksa referans görsel ya da ölçülü çizim de olur; modeli biz hazırlar, onayınıza sunarız.',
          'Manisa ve İzmir’de elden teslim ediyoruz. Türkiye’nin geri kalanına kargo ile gönderiyoruz.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'Mimarlık öğrencisiyim, acil baskı olur mu?',
        cevap:
          'Olur. Manisa CBÜ ve İzmir’deki öğrencilere 24-48 saatte ekspres baskı yapıyoruz. Jüri tarihinizi ilk mesajda yazın.',
      },
      {
        soru: 'En büyük parça ne kadar olabilir?',
        cevap:
          'Tek parçada 218 × 123 × 250 mm. Daha büyük işleri parçalara bölüp basıyor, ardından birleştiriyoruz.',
      },
      {
        soru: 'Hangi dosya türlerini kabul ediyorsunuz?',
        cevap:
          'STL, OBJ ve 3MF. Dilimleme ve destekler bizde. Dosyanız yoksa referans görsel ya da çizimden modeli biz hazırlarız.',
      },
    ],
    waMesaj: 'Merhaba, mimari maket için parça bastırmak istiyorum. Ölçek ve jüri tarihim:',
    cagri: 'Ölçeği, parça listesini ve jüri tarihinizi yazın. Süreyi ve tahmini fiyatı söyleyelim.',
    rehber: 'manisa-mimari-maket-sla-3d-baski',
  },
  {
    slug: 'sanayi-prototipi',
    kisaAd: 'Sanayi prototipi',
    hizmetTuru: 'Sanayi prototipi ve kalıp öncesi numune 3D baskısı',
    seoTitle: 'Sanayi Prototipi 3D Baskı Manisa OSB | MicronForge',
    description:
      'Manisa OSB’deki üreticiler için Tough reçineden elektronik kutu, sunum modeli ve kalıp öncesi numune. Önce numune, sonra adet fiyatı.',
    baslik: 'Kalıptan önce',
    vurgu: 'sanayi prototipi',
    giris:
      'Manisa OSB’deki üreticiler için elektronik kutu ve kapak, sunum modeli ve kalıp öncesi kontrol numunesi basıyoruz.',
    image: '/blog/manisa-osb-prototip.webp',
    imageAlt: 'Manisa OSB için siyah SLA reçine hassas endüstriyel prototip ve kumpas',
    bilgiler: [
      { etiket: 'Reçine', deger: 'Tough (ABS benzeri)' },
      { etiket: 'Katman', deger: '50 mikron' },
      { etiket: 'Tek parça', deger: '218 × 123 × 250 mm' },
      { etiket: 'Adet fiyatı', deger: 'Numune onayından sonra' },
      { etiket: 'Dosyalar', deger: 'İzniniz olmadan paylaşılmaz' },
    ],
    bolumler: [
      {
        baslik: 'Hangi işler için',
        paragraflar: ['Otomotiv yan sanayi, beyaz eşya ve elektronik gibi sektörlerdeki parçalar için uygundur.'],
        maddeler: [
          'Elektronik kutu ve kapak: montaj ve geçme kontrolü için.',
          'Sunum modeli: müşteriye ya da fuara götürülecek parça için.',
          'Kalıp öncesi kontrol numunesi: kalıba yatırım yapmadan önce ölçüyü ve formu görmek için.',
        ],
      },
      {
        baslik: 'Neden Tough reçine',
        paragraflar: [
          'Tough reçine darbeye dayanıklıdır ve kolay işlenir. 50 mikron katmanla basıyoruz.',
          'Standart reçine kırılabildiği için sanayi işlerinde önermiyoruz.',
        ],
      },
      {
        baslik: 'Önce numune, sonra adet',
        paragraflar: [
          'İlk numuneyi basıp size gönderiyoruz. Numune onaylandıktan sonra adet fiyatını ayrıca çıkarıyoruz.',
          'Çok adetli işlerde aynı tablaya birden fazla parça yerleştiği için birim fiyat düşebilir.',
        ],
      },
      {
        baslik: 'Dosya ve gizlilik',
        paragraflar: [
          'STL, OBJ ya da 3MF dosyası gönderin. Ölçülü bir çizimden modeli biz de hazırlayabiliriz.',
          'Dosyalarınız yalnızca sizin işiniz için kullanılır. Prototipleri izniniz olmadan kimseyle paylaşmıyor, çoğaltmıyoruz.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'Sanayi prototipi için hangi reçineyi kullanıyorsunuz?',
        cevap:
          'Tough (ABS benzeri) reçine. Darbeye dayanıklıdır; sunum modeli, elektronik kapak ve kalıp öncesi kontrol numunesi için uygundur. Standart reçine kırılabildiği için sanayi işlerinde önermiyoruz.',
      },
      {
        soru: 'Adet fiyatını ne zaman öğrenirim?',
        cevap:
          'İlk numune onaylandıktan sonra. Numuneyi görüp ölçüyü kontrol etmeniz, adet fiyatından önce gelir.',
      },
      {
        soru: 'Gönderdiğim dosyalar ne olacak?',
        cevap:
          'Yalnızca sizin işiniz için kullanılır. Özel tasarımları ve prototipleri izniniz olmadan kimseyle paylaşmıyor, çoğaltmıyoruz.',
      },
    ],
    waMesaj: 'Merhaba, sanayi prototipi için numune bastırmak istiyorum.',
    cagri: 'Dosyanızı ya da ölçülü çiziminizi gönderin. Reçine önerisi ve numune fiyatıyla dönelim.',
    rehber: 'manisa-osb-hassas-prototip-3d-baski',
  },
  {
    // Bilgiler atölyedeki gerçek baskıdan (4 renk filament, boyasız, tabla 33 sa 56 dk). Yazıcı adı, en büyük ölçü, katman
    // ve malzeme adı henüz doğrulanmadı: öğrenmeden eklemeyin.
    slug: 'fdm-baski',
    kisaAd: 'FDM baskı',
    hizmetTuru: 'FDM (filament) 3D baskı',
    kunye: 'FDM filament 3D baskı',
    seoTitle: 'FDM 3D Baskı Manisa: Boyasız, Renkli Parça | MicronForge',
    description:
      'Manisa’da FDM 3D baskı: rengi filamentten gelen boyasız anahtarlık, hediye ve çok adetli parça. STL, OBJ ya da 3MF gönderin, fiyatı yazalım.',
    baslik: 'FDM baskı,',
    vurgu: 'boyasız ve renkli',
    giris:
      'Rengi boyadan değil, filamentin kendisinden gelen parçalar basıyoruz. Anahtarlık, küçük hediye ve çok adetli işler için uygundur.',
    image: '/blog/fdm-noel-baba-anahtarlik-genis.jpg',
    imageBoyut: [1200, 800],
    dikeyGorsel: '/blog/fdm-noel-baba-anahtarlik.webp',
    imageAlt: 'Elde tutulan, dört renk filamentle basılmış Noel Baba anahtarlık',
    imageNot: 'Atölyeden: dört renk filamentle basılmış Noel Baba anahtarlık',
    bilgiler: [
      { etiket: 'Yöntem', deger: 'Filament eriterek baskı (FDM)' },
      { etiket: 'Renk', deger: 'Filamentin kendi rengi, boya yok' },
      { etiket: 'Örnek iş', deger: 'Dört renkli anahtarlık' },
      { etiket: 'Dosya', deger: 'STL, OBJ, 3MF' },
      { etiket: 'Teslim', deger: 'Manisa ve İzmir’de elden, Türkiye’ye kargo' },
    ],
    bolumler: [
      {
        baslik: 'Renk boyadan değil, filamentten',
        paragraflar: [
          'FDM yazıcı, filament denen plastik teli eritip katman katman serer. Parça hangi renk filamentle basılırsa o renk çıkar. Çok renkli işlerde yazıcı baskı sırasında filament değiştirir.',
          'Fotoğraftaki Noel Baba anahtarlıkta kırmızı, beyaz, sarı ve siyah olmak üzere dört renk filament var. Üstünde boya yok; ortadan kesseniz içi de renkli.',
        ],
      },
      {
        baslik: 'Hangi işler için uygun',
        maddeler: [
          'Anahtarlık ve küçük hediye.',
          'Aynı parçadan çok adet: parçaları tablaya dizip birlikte basıyoruz.',
          'Boyasız ama renkli teslim edilecek iş.',
          'Büyük ve basit formlu parça.',
        ],
      },
      {
        baslik: 'Hangi işi reçineyle basıyoruz',
        paragraflar: [
          'Küçük yüz, ince doku ve pürüzsüz yüzey isteyen işte reçine daha temiz sonuç verir. FDM baskıda yakından bakınca katman izleri görülebilir.',
          'Fotoğraftan kişiye özel figürü ve mimari maket parçalarını bu yüzden reçineyle basıyoruz. Hangisinin uygun olduğundan emin değilseniz parçanızı gönderin, biz söyleyelim.',
        ],
      },
      {
        baslik: 'Baskı ne kadar sürer',
        paragraflar: [
          'Renk değiştirmek baskıyı uzatır. Bir tabla dolusu Noel Baba anahtarlık 33 saat 56 dakika sürdü.',
          'Sizin işinizin süresi parçanın boyuna, renk sayısına ve adede bağlı. Teslim gününü teklifte yazıyoruz.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'FDM baskı ile reçine baskının farkı ne?',
        cevap:
          'FDM plastik filamenti eritip serer, reçine baskı sıvı reçineyi ışıkla sertleştirir. Renkli, boyasız ve çok adetli işte FDM; küçük yüz ve ince detay isteyen işte reçine daha uygundur.',
      },
      {
        soru: 'Parçayı boyuyor musunuz?',
        cevap: 'FDM işlerinde renk filamentin kendisinden gelir, parça boyanmadan teslim edilir.',
      },
      {
        soru: 'Kendi modelimi bastırabilir miyim?',
        cevap:
          'Evet. STL, OBJ ya da 3MF dosyanızı gönderin. Dosyanız yoksa fotoğraf ya da çizim de olur; modeli biz hazırlar, baskıdan önce onayınıza sunarız.',
      },
      {
        soru: 'Fiyatı nasıl öğrenirim?',
        cevap:
          'WhatsApp’tan dosyayı ya da fotoğrafı gönderin; kaç adet ve hangi renkleri istediğinizi yazın. Çalışma saatlerinde yaklaşık 30 dakika içinde tahmini fiyat ve süreyi yazarız.',
      },
    ],
    waMesaj: 'Merhaba, FDM (renkli filament) baskı yaptırmak istiyorum. Adet ve renkler:',
    cagri: 'Dosyanızı ya da fotoğrafını gönderin, adedi ve renkleri yazın. Tahmini fiyatı ve süreyi söyleyelim.',
    rehber: 'sla-recineli-baski-mi-fdm-mi',
  },
  {
    slug: 'eklemeli-imalat',
    kisaAd: 'Eklemeli imalat',
    hizmetTuru: 'Eklemeli imalat (SLA reçine 3D baskı)',
    seoTitle: 'Eklemeli İmalat Manisa: SLA Reçine 3D Baskı | MicronForge',
    description:
      'Manisa’da eklemeli imalat: SLA reçineyle prototip, kalıp öncesi numune ve az adetli parça. 25 mikron katman, STL, OBJ ya da 3MF dosyadan.',
    baslik: 'Eklemeli imalat,',
    vurgu: 'katman katman',
    giris:
      'Parçayı dijital modelden, malzemeyi katman katman ekleyerek üretiyoruz. Prototip, numune ve az adetli parça için kalıp gerekmez.',
    image: '/blog/manisa-3d-baski-rehberi.webp',
    imageAlt: 'Manisa 3D baskı atölyesinde SLA reçine figür, mimari maket ve endüstriyel prototip örnekleri',
    bilgiler: [
      { etiket: 'Yöntem', deger: 'Reçine fotopolimerizasyonu (MSLA)' },
      { etiket: 'Yazıcı', deger: 'Saturn 4 Ultra 16K' },
      { etiket: 'Katman', deger: '25 ya da 50 mikron' },
      { etiket: 'Tek parça', deger: '218 × 123 × 250 mm' },
      { etiket: 'Dosya', deger: 'STL, OBJ, 3MF' },
    ],
    bolumler: [
      {
        baslik: 'Eklemeli imalat nedir',
        paragraflar: [
          'Eklemeli imalat parçayı malzemeyi katman katman ekleyerek üretir. İngilizcede additive manufacturing denir; günlük dilde 3D baskı aynı şeyi anlatır.',
          'CNC gibi talaşlı yöntemler bloktan malzeme kaldırır. Plastik enjeksiyon önce kalıp ister. Eklemeli imalatta kalıp ya da takım gerekmez: dijital model hazırsa baskı ve kürleme 6-24 saat sürer.',
        ],
      },
      {
        baslik: 'Hangi yöntemi kullanıyoruz',
        paragraflar: [
          'ISO/ASTM 52900 standardı eklemeli imalatı yedi yöntem ailesine ayırır. Biz ağırlıkla reçine banyosunda fotopolimerizasyon kullanıyoruz: sıvı reçine 405 nm UV ışıkla katman katman sertleşir. Renkli ve boyasız işlerde malzeme ekstrüzyonu, yani FDM de kullanıyoruz.',
          'Saturn 4 Ultra 16K MSLA yazıcıda 25 mikron katmanla basıyoruz; Tough reçinede katman 50 mikron. Her parça IPA ile yıkanır, UV ile kürlenir, destekleri elde temizlenir.',
        ],
      },
      {
        baslik: 'Hangi işler için uygun',
        paragraflar: [
          'Binlerce adetlik seri üretimde kalıp çoğu zaman daha ekonomiktir. Eklemeli imalat kalıptan önceki aşamada ve az adetli işlerde öne çıkar.',
        ],
        maddeler: [
          'Kalıp öncesi kontrol numunesi',
          'Elektronik kutu ve kapak prototipi',
          'Sunum ve fuar modeli',
          'Mimari maket parçaları',
          'Az adetli özel parça ve figür',
        ],
      },
      {
        baslik: 'Malzeme seçimi',
        paragraflar: ['Reçineyi parçanın ne yapacağına göre seçiyoruz. Emin değilseniz teklifte biz öneririz.'],
        maddeler: [
          'Standart reçine: en ince detay için. Figür ve makette kullanıyoruz; darbeye hassastır.',
          'Tough reçine (ABS benzeri): darbeye dayanıklı. Prototip, montaj parçası ve fonksiyonel test için.',
          'Renkli ve şeffaf reçine: renk reçinenin içinde, parça boyanmadan teslim edilebilir.',
        ],
      },
      {
        baslik: 'Dosyadan parçaya',
        paragraflar: ['Dosyası hazır, onaylanmış bir işte toplam süre yaklaşık 48 saat.'],
        maddeler: [
          'Dosya: STL, OBJ ya da 3MF gönderin. Dosyanız yoksa ölçülü çizimden modeli biz hazırlarız.',
          'Hazırlık: dilimleme, yönlendirme ve destekler bizde.',
          'Baskı ve kürleme: 6-24 saat.',
          'Teslim: Manisa ve İzmir’de elden, Türkiye’nin geri kalanına kargo.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'Eklemeli imalat ile 3D baskı aynı şey mi?',
        cevap:
          'Aynı üretim yaklaşımını anlatır. Sanayide eklemeli imalat, günlük dilde 3D baskı denir. İkisinde de parça katman katman üretilir.',
      },
      {
        soru: 'Hangi yöntemle basıyorsunuz?',
        cevap:
          'Reçine (SLA/MSLA) ve filament (FDM) yöntemiyle basıyoruz. Parçanız için hangisinin uygun olduğunu dosyanıza bakıp söyleriz.',
      },
      {
        soru: 'Hangi dosya türlerini kabul ediyorsunuz?',
        cevap:
          'STL, OBJ ve 3MF. Dilimleme ve destekler bizde. Dosyanız yoksa ölçülü çizimden modeli biz hazırlarız.',
      },
      {
        soru: 'Gönderdiğim dosyalar ne olacak?',
        cevap:
          'Yalnızca sizin işiniz için kullanılır. Özel tasarımları ve prototipleri izniniz olmadan kimseyle paylaşmıyor, çoğaltmıyoruz.',
      },
    ],
    waMesaj: 'Merhaba, eklemeli imalat (3D baskı) ile parça ürettirmek istiyorum.',
    cagri: 'Dosyanızı ya da ölçülü çiziminizi gönderin. Reçine önerisi ve tahmini fiyatla dönelim.',
    rehber: 'sla-recineli-baski-mi-fdm-mi',
  },
  {
    slug: '3d-baski-fiyatlari',
    kisaAd: '3D baskı fiyatları',
    seoTitle: '3D Baskı Fiyatları Manisa: Fiyatı Ne Belirler | MicronForge',
    description:
      'Reçine 3D baskı fiyatını ölçü, reçine, yüzey işlemi, adet ve modelleme belirler. Fotoğraf gönderin, çalışma saatlerinde yaklaşık 30 dakikada yazalım.',
    baslik: '3D baskı fiyatı',
    vurgu: 'ölçüye göre',
    giris:
      'Her parçanın fiyatını ayrı hesaplıyoruz. Aşağıdaki bantlar fikir verir; kesin fiyat model onaylandıktan sonra netleşir.',
    bilgiler: [
      { etiket: 'Tahmini fiyat', deger: 'Yaklaşık 30 dakikada' },
      { etiket: 'Kesin fiyat', deger: 'Model onayından sonra' },
      { etiket: 'Toplu iş', deger: 'Önce numune, sonra adet fiyatı' },
      { etiket: 'Yeniden baskı', deger: 'Hata bizdense ücretsiz' },
      { etiket: 'Çalışma saatleri', deger: 'Pazartesi-Cumartesi, 09.00-19.00' },
    ],
    bolumler: [
      {
        baslik: 'Fiyatı ne belirler',
        maddeler: [
          'Boy ve hacim: parça büyüdükçe kullanılan reçine ve baskı süresi artar.',
          'Reçine: standart, Tough ya da renkli ve şeffaf reçine.',
          'Yüzey işlemi: boyasız, astarlı ya da boyalı.',
          'Adet: aynı tablaya birden fazla parça sığarsa birim fiyat düşebilir.',
          'Modelleme: dosyanız yoksa modeli biz hazırlarız; bu iş fiyata eklenir.',
        ],
      },
      {
        baslik: 'Boyuta göre üç bant',
        paragraflar: ['Bantlar, işinizin hangi aralığa düştüğünü görmeniz için.'],
        bantlar: [
          {
            ad: 'Küçük',
            olcu: '5 cm’den küçük',
            ornek: '32 mm masa oyunu figürü, 1/100 maket insanı, anahtarlık',
            teslim: 'Yıkanmış, kürlenmiş, destekleri temizlenmiş',
          },
          {
            ad: 'Orta',
            olcu: '5-10 cm',
            ornek: '75 mm koleksiyon figürü, çift figürü, masa standı',
            teslim: 'İsterseniz astarlı (ek ücretli)',
          },
          {
            ad: 'Büyük',
            olcu: '10 cm’den büyük',
            ornek: 'Dekor heykeli, maket seti, sanayi numunesi',
            teslim: 'Tek parçaya sığmayan işlerde parçalı baskı ve montaj',
          },
        ],
      },
      {
        baslik: 'Toplu sipariş ve numune',
        paragraflar: [
          'Toplu sipariş, kırtasiye ve mağaza işleri ya da sanayi numunesi için önce bir numune basıyoruz.',
          'Adet fiyatını numune onayından sonra çıkarıyoruz.',
        ],
      },
      {
        baslik: 'Fiyatı en hızlı nasıl öğrenirsiniz',
        paragraflar: ['Çalışma saatlerinde yaklaşık 30 dakika içinde tahmini fiyat ve süreyle döneriz.'],
        maddeler: [
          'Parçanın fotoğrafını ya da dosyasını gönderin.',
          'Yaklaşık ölçüyü ve adedi yazın.',
          'Boyasız, astarlı ya da boyalı istediğinizi belirtin.',
        ],
      },
    ],
    sorular: [
      {
        soru: 'Fiyat listeniz var mı?',
        cevap:
          'Sabit bir liste yok. Her parçanın fiyatını ölçüsüne, reçinesine ve yüzey işlemine göre ayrı hesaplıyoruz. Fotoğraf gönderirseniz tahmini fiyatı yazarız.',
      },
      {
        soru: 'Fiyatı nasıl öğrenirim?',
        cevap:
          'En hızlısı WhatsApp’tan fotoğraf göndermek. Çalışma saatlerinde yaklaşık 30 dakika içinde tahmini fiyat ve süreyi yazarız. Kesin fiyat, model onaylandıktan sonra belli olur.',
      },
      {
        soru: 'Baskı hatalı çıkarsa ne olur?',
        cevap:
          'Baskı hatası bizden kaynaklanıyorsa parçayı ücretsiz yeniden basarız. Her parçayı paketlemeden önce tek tek kontrol ediyoruz.',
      },
    ],
    waMesaj: 'Merhaba, 3D baskı için fiyat almak istiyorum.',
    cagri: 'Parçanın fotoğrafını ve yaklaşık ölçüsünü gönderin. Tahmini fiyatı yazalım.',
    rehber: 'manisa-3d-baski-hizmeti-rehberi',
  },
]

export const getHizmet = (slug) => hizmetler.find((h) => h.slug === slug)

export const hizmetUrl = (hizmet) => `${SITE_URL}/${hizmet.slug}`

// Hizmet sayfasında görünen içerik: hizmet (Service, sağlayıcı index.html'deki LocalBusiness), sayfa yolu ve SSS.
// Fiyat sayfası bir hizmet değil, rehber sayfasıdır: Service yerine WebPage düğümü alır.
export const hizmetJsonLd = (hizmet) => ({
  '@context': 'https://schema.org',
  '@graph': [
    hizmet.hizmetTuru
      ? {
          '@type': 'Service',
          '@id': `${hizmetUrl(hizmet)}#service`,
          name: hizmet.kisaAd,
          serviceType: hizmet.hizmetTuru,
          description: hizmet.description,
          url: hizmetUrl(hizmet),
          ...(hizmet.image ? { image: `${SITE_URL}${hizmet.image}` } : {}),
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: [
            { '@type': 'City', name: 'Manisa' },
            { '@type': 'City', name: 'İzmir' },
            { '@type': 'Country', name: 'Türkiye' },
          ],
        }
      : {
          '@type': 'WebPage',
          '@id': `${hizmetUrl(hizmet)}#webpage`,
          name: hizmet.seoTitle,
          description: hizmet.description,
          url: hizmetUrl(hizmet),
          inLanguage: 'tr-TR',
          about: { '@id': `${SITE_URL}/#business` },
        },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: hizmet.kisaAd, item: hizmetUrl(hizmet) },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: hizmet.sorular.map(({ soru, cevap }) => ({
        '@type': 'Question',
        name: soru,
        acceptedAnswer: { '@type': 'Answer', text: cevap },
      })),
    },
  ],
})
