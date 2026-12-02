// Dönüşüm ölçümü: WhatsApp, telefon ve Instagram bağlantılarına tıklanınca GTM veri katmanına (dataLayer) özel olay yazar.
// Olaylar: whatsapp_tiklama, telefon_tiklama, instagram_tiklama. Parametreler:
//   tiklama_konumu  bağlantının bulunduğu bölüm (hero, order, faq, instagram, teklif_formu, menu, footer, sabit_dugme…);
//                   kimlikli bölümü olmayan yerde sayfa türü (urun_sayfasi, magaza, blog, ana_sayfa)
//   sayfa_yolu      tıklamanın olduğu sayfa (ör. /magaza/venom)
// Bu olaylar GA4'e kendiliğinden gitmez: GTM'de "Özel etkinlik" tetikleyicisi ve bir GA4 etkinlik etiketi gerekir.
// Ayrıca GA4'ün gelişmiş ölçümü wa.me bağlantılarını zaten `click` (link_domain: wa.me) olarak kaydeder; ikisinden
// yalnız birini "önemli etkinlik" yapın, yoksa aynı tıklama iki kez sayılır.
const OLAYLAR = [
  [/^https:\/\/wa\.me\//, 'whatsapp_tiklama'],
  [/^tel:/, 'telefon_tiklama'],
  [/^https:\/\/(www\.)?instagram\.com\//, 'instagram_tiklama'],
]

const sayfaTuru = (yol) =>
  yol.startsWith('/magaza/') ? 'urun_sayfasi' : yol.startsWith('/magaza') ? 'magaza' : yol.startsWith('/blog') ? 'blog' : 'ana_sayfa'

// Bağlantının konumu: önce data-olcum-konum, sonra en yakın kimlikli bölüm, sonra yerleşim öğesi
function konum(a) {
  if (a.dataset.olcumKonum) return a.dataset.olcumKonum
  if (a.closest('#mobil-menu')) return 'menu'
  const bolum = a.closest('section[id], main [id]')
  if (bolum?.id) return bolum.id
  if (a.closest('main')) return sayfaTuru(window.location.pathname)
  if (a.closest('header')) return 'menu'
  if (a.closest('footer')) return 'footer'
  if (a.closest('aside')) return 'sabit_dugme'
  return 'diger'
}

export function olcumuBaslat() {
  // Yakalama evresinde dinlenir: bağlantı yeni sekmede açılsa ya da React olayı durdursa da kayıt düşer
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null
      if (!a) return
      const olay = OLAYLAR.find(([desen]) => desen.test(a.getAttribute('href')))
      if (!olay) return
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: olay[1], tiklama_konumu: konum(a), sayfa_yolu: window.location.pathname })
    },
    { capture: true },
  )
}
