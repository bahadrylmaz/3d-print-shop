import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'

// Route bazlı kod bölme: ana sayfa mağaza kodunu/görsellerini yüklemez.
const Home = lazy(() => import('./pages/Home'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const HizmetSayfasi = lazy(() => import('./pages/HizmetSayfasi'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Yönlendiriciden bağımsız uygulama ağacı. Tarayıcıda BrowserRouter, derlemede (scripts/ssr.js) MemoryRouter içinde
// aynı ağaç çizilir: hydrateRoot sunucu HTML'ini ancak ağaçlar birebir aynıysa yeniden kullanır (useId dahil).
export function Uygulama() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-alci" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/magaza" element={<ShopPage />} />
          <Route path="/magaza/:slug" element={<ProductDetail />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          {/* Hizmet sayfaları (src/data/hizmetler.js). Sabit yollar (/magaza, /blog) önceliklidir; bilinmeyen adres 404 görünümünü alır. */}
          <Route path="/:hizmetSlug" element={<HizmetSayfasi />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Analytics />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Uygulama />
    </BrowserRouter>
  )
}
