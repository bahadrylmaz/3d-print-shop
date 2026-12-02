// Sayfaları derlemede HTML'e çevirir. scripts/prerender.mjs bunu Vite'ın ssrLoadModule'ü ile yükler.
// Tarayıcıdaki ağacın aynısı (src/App.jsx Uygulama) MemoryRouter içinde çizilir; react-dom/static'in prerender'ı tembel
// (lazy) sayfaların ve Suspense sınırlarının hepsini bekler. Çıktı hydrateRoot ile tarayıcıda yeniden kullanılır.
import { createElement as h, StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { MemoryRouter } from 'react-router-dom'
import { Uygulama } from '../src/App.jsx'

export async function sayfaHtml(yol) {
  const { prelude } = await prerenderToNodeStream(
    h(StrictMode, null, h(MemoryRouter, { initialEntries: [yol] }, h(Uygulama))),
  )
  let html = ''
  for await (const parca of prelude) html += parca
  return html
}
