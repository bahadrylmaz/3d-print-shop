// Blog yazısı denetimi: npm run blog:kontrol [slug]. Slug verilmezse en yeni yazı denetlenir.
// docs/blog/REHBER.md'deki ölçülebilir kuralları uygular; hata varsa 1 ile çıkar ve yazı yayınlanmaz.
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const vite = await createServer({
  root: kok,
  configFile: resolve(kok, 'vite.config.js'),
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
})
let blog, urunler, hizmetVerisi
try {
  blog = await vite.ssrLoadModule('/src/data/blogPosts.js')
  urunler = (await vite.ssrLoadModule('/src/data/products.js')).products
  hizmetVerisi = (await vite.ssrLoadModule('/src/data/hizmetler.js')).hizmetler
} finally {
  await vite.close()
}
const { blogPosts, BAGLANTI_DESENI, duzMetin } = blog

const slug = process.argv[2]
const yazi = slug ? blogPosts.find((p) => p.slug === slug) : blogPosts[0]
if (!yazi) {
  console.error(`Yazı bulunamadı: ${slug}`)
  process.exit(1)
}
const digerleri = blogPosts.filter((p) => p !== yazi)
const hatalar = []
const iste = (kosul, mesaj) => kosul || hatalar.push(mesaj)

for (const alan of ['slug', 'title', 'seoTitle', 'description', 'excerpt', 'category', 'audience', 'published', 'updated', 'readTime', 'image', 'imageAlt'])
  iste(typeof yazi[alan] === 'string' && yazi[alan].trim(), `alan eksik: ${alan}`)

const metinler = [
  ...(yazi.intro ?? []),
  ...(yazi.sections ?? []).flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.note ? [s.note] : [])]),
  ...(yazi.faqs ?? []).flatMap((f) => [f.question, f.answer]),
]
const govde = metinler.join('\n')
const kelime = duzMetin(govde).split(/\s+/).filter(Boolean).length
const sure = `${Math.max(3, Math.round(kelime / 180))} dk`

iste(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(yazi.slug), 'slug yalnız küçük harf, rakam ve tire içermeli')
iste(!digerleri.some((p) => p.slug === yazi.slug || p.title === yazi.title || p.seoTitle === yazi.seoTitle), 'slug, title ya da seoTitle başka yazıda var')
iste(yazi.seoTitle.length <= 60, `seoTitle ${yazi.seoTitle.length} karakter (en çok 60)`)
iste(yazi.description.length >= 110 && yazi.description.length <= 160, `description ${yazi.description.length} karakter (110-160)`)
iste(/^\d{4}-\d{2}-\d{2}$/.test(yazi.published) && yazi.published <= new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' }), 'published gelecekte ya da bozuk')
iste(yazi.updated >= yazi.published, 'updated, published tarihinden önce')
iste(kelime >= 650 && kelime <= 1600, `${kelime} kelime (650-1600)`)
iste(yazi.readTime === sure, `readTime "${yazi.readTime}" yerine "${sure}" olmalı`)
iste((yazi.sections ?? []).length >= 4, 'en az 4 bölüm gerekli')
iste((yazi.faqs ?? []).length >= 3, 'en az 3 soru gerekli')
iste((yazi.keywords ?? []).length >= 3, 'en az 3 anahtar kelime gerekli')
iste(!digerleri.some((p) => p.keywords[0].toLocaleLowerCase('tr') === yazi.keywords?.[0]?.toLocaleLowerCase('tr')), 'ana anahtar kelime (keywords[0]) başka yazının hedefi')

const adresler = new Set([
  '/', '/#order', '/#faq', '/#materials', '/magaza', '/blog',
  ...urunler.map((u) => `/magaza/${u.id}`),
  ...blogPosts.map((p) => `/blog/${p.slug}`),
  ...hizmetVerisi.map((h) => `/${h.slug}`),
])
const baglantilar = [...govde.matchAll(BAGLANTI_DESENI)].map((m) => m[2])
iste(baglantilar.length >= 3 && baglantilar.length <= 8, `${baglantilar.length} iç bağlantı (3-8)`)
iste(baglantilar.some((b) => hizmetVerisi.some((h) => b === `/${h.slug}`)), 'en az bir hizmet sayfasına bağlantı gerekli')
for (const b of baglantilar) iste(adresler.has(b), `kırık iç bağlantı: ${b}`)
iste(!/\]\(https?:/.test(govde), 'yazı içinde dış bağlantı desteklenmiyor')
iste(existsSync(resolve(kok, 'public', yazi.image.slice(1))), `kapak dosyası yok: public${yazi.image}`)

const tumMetin = [yazi.title, yazi.seoTitle, yazi.description, yazi.excerpt, yazi.imageAlt, govde].join('\n')
const YASAK = [
  [/[—–]/, 'uzun ya da kısa tire'],
  [/!/, 'ünlem'],
  [/₺|\d\s?(TL|lira)\b/i, 'fiyat (sitede sabit fiyat yok)'],
  [/7\/24|%\s?\d|\d\s?%/, 'yüzde ya da 7/24 iddiası'],
  [/hayallerinizi|kusursuz|mükemmel|yenilikçi|inovatif|son teknoloji|benzersiz|eşsiz|profesyonel çözüm|müşteri memnuniyeti|kaçırmayın|günümüzde|dünya standart/i, 'yasak kalıp'],
  [/marvel|disney|star wars|stranger things|netflix|dc comics|warner|harry potter|pokemon|anime karakter/i, 'lisanslı marka adı'],
]
for (const [desen, ad] of YASAK) {
  const m = tumMetin.match(desen)
  iste(!m, `${ad}: "${m?.[0]}"`)
}

console.log(`${yazi.slug} (${yazi.published}): ${kelime} kelime, ${sure}, ${yazi.sections.length} bölüm, ${yazi.faqs.length} soru, ${baglantilar.length} iç bağlantı`)
if (hatalar.length) {
  console.error(hatalar.map((h) => `  HATA ${h}`).join('\n'))
  process.exit(1)
}
console.log('  tamam')
