import usePageSeo from '../hooks/usePageSeo'
import SayfaIskeleti from '../components/yerlesim/SayfaIskeleti'
import Magaza from '../components/magaza/Magaza'
import { MAGAZA_SEO } from '../data/sayfaSeo'

// /magaza: başlık ve açıklama src/data/sayfaSeo.js'te (ön-render de oradan okur). Kanonik adres filtreden bağımsız olarak /magaza.
export default function ShopPage() {
  usePageSeo({ ...MAGAZA_SEO, path: '/magaza' })

  return (
    <SayfaIskeleti>
      <Magaza />
    </SayfaIskeleti>
  )
}
