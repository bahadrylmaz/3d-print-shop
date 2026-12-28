// Derleme sonrası ön-render (npm run build): vite build'in ürettiği dist/index.html kabuğundan her gerçek sayfa için
// statik HTML yazar: ana sayfa (dist/index.html), /magaza, ürünler, /blog, yazılar ve hizmet sayfaları (src/data/hizmetler.js). Her sayfanın <head>'i kendi başlık,
// açıklama, kanonik, paylaşım görseli ve JSON-LD'sini taşır; <div id="root"> içinde sayfanın kendisi çizilidir
// (scripts/ssr.js). Böylece JS çalıştırmayan botlar (AI tarayıcıları, WhatsApp/Instagram önizlemesi) sayfayı görür ve
// içerik JS inmeden ekrana gelir. Ayrıca 404.html, sitemap.xml ve feed.xml yazılır.
// Vercel yönlendirmesi (vercel.json): /magaza, /blog ve hizmet adresleri bu dosyalara gider; listede olmayan her adres 404.html'i
// HTTP 404 ile alır.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  SITE_URL,
  blogCollectionJsonLd,
  blogPostJsonLd,
  blogPosts,
} from '../src/data/blogPosts.js'
import { BLOG_LISTE_SEO } from '../src/data/blogSeo.js'
import { createServer } from 'vite'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distRoot = resolve(projectRoot, 'dist')
const baseHtml = await readFile(resolve(distRoot, 'index.html'), 'utf8')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const escapeXml = escapeHtml

const setTitle = (html, value) => html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(value)}</title>`)

const setMeta = (html, attribute, key, value) => {
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`
  const matcher = new RegExp(`<meta[^>]+${attribute}=["']${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`, 'i')
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

const setCanonical = (html, url) => {
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`
  const matcher = /<link[^>]+rel=["']canonical["'][^>]*>/i
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

const setPageMeta = ({ html, title, description, url, image, imageWidth = 1440, imageHeight = 960, type = 'website', published, modified }) => {
  let result = setTitle(html, title)
  result = setCanonical(result, url)
  result = setMeta(result, 'name', 'description', description)
  result = setMeta(result, 'property', 'og:title', title)
  result = setMeta(result, 'property', 'og:description', description)
  result = setMeta(result, 'property', 'og:url', url)
  result = setMeta(result, 'property', 'og:type', type)
  result = setMeta(result, 'property', 'og:image', image)
  result = setMeta(result, 'property', 'og:image:width', String(imageWidth))
  result = setMeta(result, 'property', 'og:image:height', String(imageHeight))
  result = setMeta(result, 'name', 'twitter:title', title)
  result = setMeta(result, 'name', 'twitter:description', description)
  result = setMeta(result, 'name', 'twitter:image', image)
  if (published) result = setMeta(result, 'property', 'article:published_time', published)
  if (modified) result = setMeta(result, 'property', 'article:modified_time', modified)
  return result
}

// index.html'deki statik @graph ana sayfanın SSS'sini (FAQPage) de taşır. Yapılandırılmış veri sayfada görünen içeriği
// anlatmalı; blog ve 404 sayfalarında o SSS görünmediği için FAQPage düğümü çıkarılır (blog yazısının kendi FAQPage'i ayrı blokta).
const anaSayfaSssCikar = (html) =>
  html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i, (tum, ac, govde, kapa) => {
    const veri = JSON.parse(govde)
    if (!Array.isArray(veri['@graph'])) return tum
    veri['@graph'] = veri['@graph'].filter((dugum) => dugum['@type'] !== 'FAQPage')
    return `${ac}${JSON.stringify(veri).replaceAll('<', '\\u003c')}${kapa}`
  })

const wrapStaticRoot = (content) =>
  `<div id="root" data-prerendered="true">${content}</div>`

// Statik gövde: tarayıcıdaki uygulama ağacı Vite SSR ile HTML'e çevrilir (scripts/ssr.js). Sınıflar dist CSS'inde zaten var.
const vite = await createServer({
  root: projectRoot,
  configFile: resolve(projectRoot, 'vite.config.js'),
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
})
// products.js ve sayfaSeo.js de Vite üzerinden yüklenir: uzantısız iç import'ları (ör. '../data/iletisim') düz Node çözemez.
let sayfaHtml
let products
let seo
let hizmetVerisi
try {
  ;({ sayfaHtml } = await vite.ssrLoadModule('/scripts/ssr.js'))
  ;({ products } = await vite.ssrLoadModule('/src/data/products.js'))
  seo = await vite.ssrLoadModule('/src/data/sayfaSeo.js')
  hizmetVerisi = await vite.ssrLoadModule('/src/data/hizmetler.js')
} catch (hata) {
  await vite.close()
  throw hata
}

const jsonLdEtiketi = (id, veri) =>
  `<script type="application/ld+json" id="${id}">${JSON.stringify(veri).replaceAll('<', '\\u003c')}</script>`

// sssKalsin: ana sayfanın SSS'si (FAQPage) yalnız ana sayfada görünür; diğer sayfalardan çıkarılır.
const writePage = async (relativePath, html, content, { jsonLd, jsonLdId, sssKalsin = false } = {}) => {
  const outputPath = resolve(distRoot, relativePath, 'index.html')
  await mkdir(dirname(outputPath), { recursive: true })
  let sonuc = (sssKalsin ? html : anaSayfaSssCikar(html)).replace(/\s*<noscript>[\s\S]*?<\/noscript>/i, '')
  if (jsonLd) sonuc = sonuc.replace('</head>', `    ${jsonLdEtiketi(jsonLdId, jsonLd)}\n  </head>`)
  const govdeli = sonuc.replace('<div id="root"></div>', wrapStaticRoot(content))
  if (govdeli === sonuc) throw new Error(`${relativePath || '/'}: kabukta boş <div id="root"></div> bulunamadı`)
  await writeFile(outputPath, govdeli, 'utf8')
}

const blogUrl = `${SITE_URL}/blog`
let sayfaSayisi = 0
const yaz = async (...args) => {
  await writePage(...args)
  sayfaSayisi += 1
}

try {
  // Ana sayfa: kabuğun <head>'i zaten ana sayfanınki (başlık, kanonik, LocalBusiness + SSS JSON-LD)
  await yaz('', baseHtml, await sayfaHtml('/'), { sssKalsin: true })

  await yaz(
    'magaza',
    setPageMeta({
      html: baseHtml,
      ...seo.MAGAZA_SEO,
      url: `${SITE_URL}/magaza`,
      image: `${SITE_URL}/og-image.png`,
      imageWidth: 1200,
      imageHeight: 630,
    }),
    await sayfaHtml('/magaza'),
    { jsonLd: seo.magazaJsonLd(), jsonLdId: seo.MAGAZA_JSONLD_ID },
  )

  for (const urun of products) {
    const foto = urun.photos?.[0]
    const yatay = foto?.includes('-genis-')
    await yaz(
      `magaza/${urun.id}`,
      setPageMeta({
        html: baseHtml,
        ...seo.urunSeo(urun),
        url: `${SITE_URL}/magaza/${urun.id}`,
        image: foto ? `${SITE_URL}${foto}` : `${SITE_URL}/og-image.png`,
        imageWidth: foto ? (yatay ? 1440 : 1080) : 1200,
        imageHeight: foto ? (yatay ? 1080 : 1440) : 630,
      }),
      await sayfaHtml(`/magaza/${urun.id}`),
      { jsonLd: seo.urunKirintiJsonLd(urun), jsonLdId: seo.URUN_JSONLD_ID },
    )
  }

  const listHtml = setPageMeta({
    html: baseHtml,
    ...BLOG_LISTE_SEO,
    url: blogUrl,
    image: `${SITE_URL}${blogPosts[0].image}`,
  })
  await yaz('blog', listHtml, await sayfaHtml('/blog'), {
    jsonLd: blogCollectionJsonLd,
    jsonLdId: 'blog-collection-jsonld',
  })

  for (const post of blogPosts) {
    const url = `${blogUrl}/${post.slug}`
    const html = setPageMeta({
      html: baseHtml,
      title: post.seoTitle,
      description: post.description,
      url,
      image: `${SITE_URL}${post.image}`,
      type: 'article',
      published: post.published,
      modified: post.updated,
    })
    await yaz(`blog/${post.slug}`, html, await sayfaHtml(`/blog/${post.slug}`), {
      jsonLd: blogPostJsonLd(post),
      jsonLdId: 'blog-post-jsonld',
    })
  }

  // Hizmet sayfaları: görseli olmayan (fiyat) sayfa genel paylaşım görselini alır.
  for (const hizmet of hizmetVerisi.hizmetler) {
    await yaz(
      hizmet.slug,
      setPageMeta({
        html: baseHtml,
        title: hizmet.seoTitle,
        description: hizmet.description,
        url: hizmetVerisi.hizmetUrl(hizmet),
        image: hizmet.image ? `${SITE_URL}${hizmet.image}` : `${SITE_URL}/og-image.png`,
        imageWidth: hizmet.imageBoyut?.[0] ?? (hizmet.image ? 1440 : 1200),
        imageHeight: hizmet.imageBoyut?.[1] ?? (hizmet.image ? 960 : 630),
      }),
      await sayfaHtml(`/${hizmet.slug}`),
      { jsonLd: hizmetVerisi.hizmetJsonLd(hizmet), jsonLdId: hizmetVerisi.HIZMET_JSONLD_ID },
    )
  }
} finally {
  await vite.close()
}

// 404.html: Vercel, dosyası ya da yönlendirmesi olmayan her istekte (ör. /olmayan-sayfa, eski /magaza/:slug, olmayan
// /blog/:slug) bunu HTTP 404 ile sunar. Kökü boştur: uygulama adrese göre NotFound ya da "bulunamadı" görünümünü çizer.
// JS çalışmadan önce de noindex ve kanoniksiz.
let html404 = setTitle(anaSayfaSssCikar(baseHtml), 'Sayfa bulunamadı | MicronForge')
html404 = setMeta(html404, 'name', 'robots', 'noindex, follow')
html404 = html404.replace(/\s*<link[^>]+rel=["']canonical["'][^>]*>/i, '').replace(/\s*<noscript>[\s\S]*?<\/noscript>/i, '')
await writeFile(resolve(distRoot, '404.html'), html404, 'utf8')

const urls = [
  { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
  ...hizmetVerisi.hizmetler.map((hizmet) => ({
    loc: hizmetVerisi.hizmetUrl(hizmet),
    changefreq: 'monthly',
    priority: '0.9',
  })),
  { loc: `${SITE_URL}/magaza`, changefreq: 'weekly', priority: '0.9' },
  ...products.map((product) => ({
    loc: `${SITE_URL}/magaza/${product.id}`,
    changefreq: 'monthly',
    priority: product.id === 'ozel-figur' ? '0.8' : '0.7',
  })),
  { loc: `${SITE_URL}/blog`, changefreq: 'weekly', priority: '0.9', lastmod: blogPosts[0].updated },
  ...blogPosts.map((post) => ({
    loc: `${SITE_URL}/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: post.updated,
  })),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `\n    <lastmod>${url.lastmod}</lastmod>` : ''}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`
await writeFile(resolve(distRoot, 'sitemap.xml'), sitemap, 'utf8')

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MicronForge 3D Baskı Rehberi</title>
    <link>${blogUrl}</link>
    <description>Manisa’da SLA reçine 3D baskı, figür, mimari maket ve endüstriyel prototip yazıları.</description>
    <language>tr-TR</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${blogPosts.map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${blogUrl}/${escapeXml(post.slug)}</link>
      <guid isPermaLink="true">${blogUrl}/${escapeXml(post.slug)}</guid>
      <pubDate>${new Date(`${post.published}T09:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`
await writeFile(resolve(distRoot, 'feed.xml'), rss, 'utf8')

console.log(`Ön-render: ${sayfaSayisi} sayfa (ana sayfa, mağaza, ${products.length} ürün, blog, ${blogPosts.length} yazı ve ${hizmetVerisi.hizmetler.length} hizmet sayfası), 404.html, sitemap.xml, feed.xml.`)
