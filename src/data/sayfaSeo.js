// Sayfaların SEO metinleri ve yapılandırılmış verisi (blogSeo.js'in eşi): sayfa bileşenleri (usePageSeo, useJsonLd) ve
// scripts/prerender.mjs (derlemede yazılan statik <head>) buradan okur. Böylece JS çalıştırmayan botların gördüğü başlık,
// açıklama ve JSON-LD, tarayıcıdaki sayfanın kendisiyle aynı kalır.
import { products, SITE } from './products'

export const ANA_SAYFA_SEO = {
  title: '3D Baskı Manisa ve İzmir: SLA Reçine Atölyesi | MicronForge',
  description:
    "Manisa'da SLA reçine 3D baskı atölyesi: elde boyanmış koleksiyon figürü, kişiye özel figür, mimari maket, sanayi prototipi. Fotoğraf gönderin, fiyatı yazalım.",
}

export const MAGAZA_SEO = {
  title: 'Mağaza | Reçine Figür ve Dekor Parçaları · MicronForge',
  description:
    "Atölyede basılmış reçine dekor ve koleksiyon parçaları. Ölçü, malzeme ve üretim süresi her üründe yazılı. Sipariş WhatsApp'tan, Manisa ve İzmir'e elden.",
}

const cumleDuzeni = (s = '') => s.charAt(0) + s.slice(1).toLocaleLowerCase('tr')

const SEO_EK = "Manisa ve İzmir'de elden teslim, Türkiye geneline kargo."

// Başlık "{ad} | MicronForge Mağaza"; ad 29 karakteri geçerse "{ad} | MicronForge"
const urunBaslik = (u) => (u.name.length > 29 ? `${u.name} | MicronForge` : `${u.name} | MicronForge Mağaza`)

// "{ad}: {desc} {Malzeme}, SLA reçine 3D baskı. Manisa ve İzmir'de ..."; 155 karakteri geçerse desc kısaltılır
function urunAciklama(u) {
  const malzeme = `${cumleDuzeni(u.material)}, SLA reçine 3D baskı.`
  const tam = `${u.name}: ${u.desc} ${malzeme} ${SEO_EK}`
  if (tam.length <= 155) return tam
  const yer = 155 - (tam.length - u.desc.length) - 1
  const kisa = u.desc.slice(0, Math.max(0, yer)).replace(/[\s,.;:]+\S*$/, '')
  return `${u.name}: ${kisa}… ${malzeme} ${SEO_EK}`
}

export const urunSeo = (u) => ({ title: urunBaslik(u), description: urunAciklama(u) })

// /magaza: ürün listesi (ItemList). Kimlik, Magaza bileşenindeki useJsonLd ile aynı: istemci aynı <script>'i günceller.
export const MAGAZA_JSONLD_ID = 'shop-itemlist-jsonld'
export const magazaJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MicronForge mağazası',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${SITE}/magaza/${p.id}`,
    name: p.name,
  })),
})

// Ürün sayfası: kırıntı (BreadcrumbList). Product verisi fiyat olmadan Search Console'da hata verdiği için yok (products.js).
export const URUN_JSONLD_ID = 'product-breadcrumb-jsonld'
export const urunKirintiJsonLd = (u) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'MicronForge', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Mağaza', item: `${SITE}/magaza` },
    { '@type': 'ListItem', position: 3, name: u.name, item: `${SITE}/magaza/${u.id}` },
  ],
})
