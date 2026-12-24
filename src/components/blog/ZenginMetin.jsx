import { Link } from 'react-router-dom'
import { BAGLANTI_DESENI } from '../../data/blogPosts'

// ZenginMetin: yazı metnindeki [görünen metin](/yol) kalıbını site içi bağlantıya çevirir, kalanı düz metin bırakır.
// Props: metin (blogPosts.js'teki paragraf, madde, not ya da cevap).
export default function ZenginMetin({ metin }) {
  const parcalar = []
  let son = 0
  for (const eslesme of metin.matchAll(BAGLANTI_DESENI)) {
    if (eslesme.index > son) parcalar.push(metin.slice(son, eslesme.index))
    parcalar.push(
      <Link
        key={eslesme.index}
        to={eslesme[2]}
        className="font-[600] text-recine underline decoration-1 underline-offset-[0.2em] transition-colors duration-(--mf-sure-hizli) ease-mf hover:text-recine-koyu"
      >
        {eslesme[1]}
      </Link>,
    )
    son = eslesme.index + eslesme[0].length
  }
  if (son < metin.length) parcalar.push(metin.slice(son))
  return parcalar
}
