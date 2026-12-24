// Blog kapağı ve LinkedIn görseli üretir (sitedeki gök zemini + yelpaze fotoğraflar). Google Chrome ve sips gerekir (macOS).
//   node scripts/blog-gorsel.mjs kapak <slug> <foto1> [foto2] [foto3]      -> public/blog/<slug>.jpg (1440 × 960, yazısız)
//   node scripts/blog-gorsel.mjs linkedin <slug> <foto1> [foto2] [foto3]   -> sosyal/linkedin/<slug>/gorsel.png (1080 × 1350)
// <foto>: public/shop içindeki ad, uzantısız (ör. keloglan-1). İlk fotoğraf ortada ve öndedir.
// LinkedIn görselindeki başlık yazının linkedinBaslik alanından, yoksa title'dan gelir; "Asıl başlık: devamı" biçiminde
// iki noktadan sonrası italik yazılır.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { getBlogPost } from '../src/data/blogPosts.js'

const kok = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const [, , tur, slug, ...fotolar] = process.argv
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

if (!['kapak', 'linkedin'].includes(tur) || !slug || !fotolar.length) {
  console.error('Kullanım: node scripts/blog-gorsel.mjs <kapak|linkedin> <slug> <foto1> [foto2] [foto3]')
  process.exit(1)
}
const url = (yol) => pathToFileURL(join(kok, 'public', yol)).href
for (const f of fotolar) {
  if (!existsSync(join(kok, 'public/shop', `${f}.jpg`))) {
    console.error(`Fotoğraf yok: public/shop/${f}.jpg`)
    process.exit(1)
  }
}
const kacir = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

const kapak = tur === 'kapak'
const [en, boy] = kapak ? [1440, 960] : [1080, 1350]
const yazi = getBlogPost(slug)
if (!kapak && !yazi) {
  console.error(`Yazı bulunamadı: ${slug}`)
  process.exit(1)
}
const [ana, ...kalan] = (yazi?.linkedinBaslik ?? yazi?.title ?? '').split(': ')
const devam = kalan.join(': ')
// Kısa başlık büyük yazılır; uzun başlık fotoğrafların üstüne taşmasın diye küçülür
const uzunluk = ana.length + devam.length
const punto = uzunluk <= 52 ? 110 : uzunluk <= 72 ? 88 : 74

// [genişlik, sol, üst, dönüş, katman]; sıra: orta, sol, sağ
const YER = kapak
  ? [[520, 460, 118, 0, 3], [420, 118, 226, -7, 2], [420, 902, 226, 7, 1]]
  : [[430, 325, 668, 0, 3], [350, 58, 768, -7, 2], [350, 672, 768, 7, 1]]
const kartlar = fotolar
  .slice(0, 3)
  .map((f, i) => {
    const [w, sol, ust, donus, z] = YER[i]
    return `<div class="kart" style="width:${w}px;left:${sol}px;top:${ust}px;rotate:${donus}deg;z-index:${z}"><img src="${url(`shop/${f}.jpg`)}"></div>`
  })
  .join('')

const html = `<!doctype html><html lang="tr"><meta charset="utf-8"><style>
@font-face{font-family:"Bodoni Moda";src:url("${url('fonts/bodoni-moda/BodoniModa-Italic-Variable.woff2')}") format("woff2");font-weight:400 900;font-style:italic}
@font-face{font-family:"Schibsted Grotesk";src:url("${url('fonts/schibsted-grotesk/SchibstedGrotesk-Variable.woff2')}") format("woff2");font-weight:400 900}
*{box-sizing:border-box;margin:0}
html,body{width:${en}px;height:${boy}px;overflow:hidden}
body{position:relative;font-family:"Schibsted Grotesk",sans-serif;color:#0D1226;background:radial-gradient(46% 34% at 12% 16%,rgba(255,255,255,.62),transparent 72%),radial-gradient(42% 34% at 92% 84%,rgba(255,255,255,.55),transparent 72%),linear-gradient(180deg,#A9C2FF 0%,#CBDDFF 48%,#E9F1FF 100%)}
.kart{position:absolute;padding:12px;border-radius:40px;background:#fff;box-shadow:0 2px 4px rgba(13,18,38,.05),0 40px 80px -30px rgba(31,44,110,.45)}
.kart img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:29px}
.marka{position:absolute;left:72px;top:68px;display:flex;align-items:center;gap:18px;font-size:34px;font-weight:700;letter-spacing:-.03em}
.marka img{width:66px;height:66px;border-radius:20px}
.adres{position:absolute;right:72px;top:84px;font-size:28px;font-weight:600;color:#414A63}
h1{position:absolute;left:72px;right:72px;top:196px;font-size:${punto}px;line-height:1.02;font-weight:800;letter-spacing:-.045em;text-wrap:balance}
h1 em{display:block;margin-top:10px;font-family:"Bodoni Moda",serif;font-weight:400;letter-spacing:-.025em;line-height:1.08}
</style><body>${
  kapak
    ? ''
    : `<div class="marka"><img src="${url('logo-kristal.jpg')}">MicronForge</div><div class="adres">micronforge.shop/blog</div><h1>${kacir(ana)}${devam ? `<em>${kacir(devam)}</em>` : ''}</h1>`
}${kartlar}</body></html>`

const gecici = mkdtempSync(join(tmpdir(), 'mf-gorsel-'))
try {
  const sayfa = join(gecici, 'sayfa.html')
  const png = join(gecici, 'cikti.png')
  writeFileSync(sayfa, html)
  execFileSync(
    CHROME,
    ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${en},${boy}`, '--virtual-time-budget=4000', `--user-data-dir=${join(gecici, 'profil')}`, `--screenshot=${png}`, pathToFileURL(sayfa).href],
    { stdio: 'ignore', timeout: 60000 },
  )
  const hedef = join(kok, kapak ? `public/blog/${slug}.jpg` : `sosyal/linkedin/${slug}/gorsel.png`)
  mkdirSync(dirname(hedef), { recursive: true })
  if (kapak) execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', png, '--out', hedef], { stdio: 'ignore' })
  else execFileSync('cp', [png, hedef])
  console.log('yazıldı:', hedef.replace(`${kok}/`, ''))
} finally {
  rmSync(gecici, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
