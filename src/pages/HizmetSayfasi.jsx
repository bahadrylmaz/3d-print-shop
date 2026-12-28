import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import SayfaIskeleti from '../components/yerlesim/SayfaIskeleti'
import Bolum from '../components/temel/Bolum'
import { Buton, MetinBaglanti } from '../components/temel/Buton'
import { Kapsayici, Izgara } from '../components/temel/Kapsayici'
import Ikon from '../components/temel/Ikon'
import UrunGorseli from '../components/temel/UrunGorseli'
import YaziSatiri from '../components/blog/YaziSatiri'
import { getBlogPost } from '../data/blogPosts'
import { HIZMET_JSONLD_ID, getHizmet, hizmetJsonLd, hizmetler } from '../data/hizmetler'
import { waBaglanti } from '../data/iletisim'
import useJsonLd from '../hooks/useJsonLd'
import usePageSeo from '../hooks/usePageSeo'
import NotFound from './NotFound'

// Hizmet sayfası (/kisiye-ozel-figur, /mimari-maket, /sanayi-prototipi, /fdm-baski, /eklemeli-imalat, /3d-baski-fiyatlari). Veri: src/data/hizmetler.js.
// Görünüm blog yazısının aynısı (BlogPost.jsx): kısa gök bandı, kalın başlık, giriş, 16:9 kapak (dikeyGorsel varsa
// kapak yerine başlığın sağında 4:5 fotoğraf); altında solda yapışkan "Kısaca" kartı (lg 3 kol), sağda 62ch okuma sütunu,
// SSS kartları, teklif paneli, sonda diğer işler. Yeni sınıf yok.
// App.jsx'te "/:hizmetSlug" yolu buraya gelir; listede olmayan tek parçalı adres 404 görünümünü alır.
export default function HizmetSayfasi() {
  const { hizmetSlug } = useParams()
  const hizmet = getHizmet(hizmetSlug)
  if (!hizmet) return <NotFound />
  return <HizmetIcerik hizmet={hizmet} />
}

const KART_BASLIK = 'm-0 font-sans text-[1.0625rem] leading-[1.35] font-[600] tracking-[-0.01em] text-grafit'

function HizmetKarti({ hizmet }) {
  return (
    <article className="h-full">
      <Link
        to={`/${hizmet.slug}`}
        className="group flex h-full flex-col rounded-panel bg-kirec p-6 text-grafit no-underline shadow-kart transition-[box-shadow,translate] duration-(--mf-sure-orta) ease-mf hover:-translate-y-1 hover:shadow-yuzen md:p-7"
      >
        <h3 className="m-0 text-[1.125rem] leading-[1.2] font-[700] tracking-[-0.02em] md:text-h3">{hizmet.kisaAd}</h3>
        <p className="m-0 mt-3 text-grafit-2">{hizmet.giris}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-small font-[600] text-grafit transition-colors duration-(--mf-sure-hizli) ease-mf group-hover:text-recine">
          Ayrıntılar
          <Ikon ad="ok" boyut={16} />
        </span>
      </Link>
    </article>
  )
}

function HizmetIcerik({ hizmet }) {
  const jsonLd = useMemo(() => hizmetJsonLd(hizmet), [hizmet])
  const digerleri = useMemo(() => hizmetler.filter((h) => h.slug !== hizmet.slug), [hizmet])
  const rehber = getBlogPost(hizmet.rehber)
  const wa = waBaglanti(hizmet.waMesaj)
  const dikey = hizmet.dikeyGorsel

  usePageSeo({
    title: hizmet.seoTitle,
    description: hizmet.description,
    path: `/${hizmet.slug}`,
    ...(hizmet.image ? { image: hizmet.image } : {}),
  })
  useJsonLd(HIZMET_JSONLD_ID, jsonLd)

  return (
    <SayfaIskeleti whatsappMesaj={hizmet.waMesaj}>
      <article aria-labelledby="hizmet-baslik">
        {/* Baş: geri bağlantı, künye, başlık, giriş, eylemler, kapak. Gök bandı yüzen menünün arkasında kalır. */}
        <div className="mf-gok-kisa h-72" aria-hidden="true" />
        <Kapsayici as="header" className="-mt-72 pt-[5.5rem]">
          {/* Dikey görselde son satır 1fr: fotoğrafın fazla boyu başlık satırlarının arasını açmasın */}
          <Izgara className={`gap-y-0 ${dikey ? 'md:grid-rows-[repeat(5,auto)_1fr]' : ''}`}>
            <nav aria-label="Sayfa yolu" className="col-span-full">
              <Link
                to="/"
                className="inline-flex min-h-11 items-center gap-2 text-small text-grafit-2 no-underline transition-colors duration-(--mf-sure-hizli) ease-mf hover:text-recine"
              >
                <Ikon ad="geri" boyut={16} />
                Ana sayfa
              </Link>
            </nav>

            <p
              className={`col-span-full m-0 mt-4 flex flex-wrap gap-x-6 gap-y-1 text-small text-grafit-2 md:mt-8 ${dikey ? 'md:col-span-7' : ''}`}
            >
              <span>{hizmet.kunye ?? (hizmet.hizmetTuru ? 'SLA reçine 3D baskı' : 'Fiyat rehberi')}</span>
              <span>Manisa ve İzmir’de elden teslim, Türkiye’ye kargo</span>
            </p>
            <h1
              id="hizmet-baslik"
              className={`col-span-full m-0 mt-4 max-w-[22ch] text-h1 font-[700] ${dikey ? 'md:col-span-7' : 'md:col-span-10 lg:col-span-9'}`}
            >
              {hizmet.baslik} <em className="mf-italik">{hizmet.vurgu}</em>
            </h1>
            <p
              className={`col-span-full m-0 mt-6 max-w-[48ch] text-lead text-grafit-2 ${dikey ? 'md:col-span-7' : 'md:col-span-8 lg:col-span-6'}`}
            >
              {hizmet.giris}
            </p>
            <div className={`col-span-full mt-8 flex flex-wrap gap-3 ${dikey ? 'md:col-span-7' : ''}`}>
              <Buton href={wa}>
                <Ikon ad="whatsapp" />
                WhatsApp’tan yazın
              </Buton>
              <Buton href="/#order" tur="cerceve">
                Teklif isteyin
              </Buton>
            </div>

            {dikey && (
              <figure className="col-span-full m-0 mt-10 max-w-[26rem] md:col-span-5 md:col-start-8 md:row-start-2 md:row-end-7 md:mt-8 md:w-full md:justify-self-end">
                <UrunGorseli
                  src={dikey}
                  alt={hizmet.imageAlt}
                  oran="dikey"
                  kose="panel"
                  oncelikli
                  sizes="(min-width: 768px) 26rem, 100vw"
                  className="shadow-kart"
                />
                {hizmet.imageNot && <figcaption className="mt-3 text-small text-sis">{hizmet.imageNot}</figcaption>}
              </figure>
            )}
            {hizmet.image && !dikey && (
              <div className="col-span-full mt-10 md:col-span-10 md:col-start-2 md:mt-14">
                <UrunGorseli
                  src={hizmet.image}
                  alt={hizmet.imageAlt}
                  oran="genis"
                  kose="panel"
                  oncelikli
                  sizes="(min-width: 768px) 82vw, 100vw"
                  className="shadow-kart"
                />
              </div>
            )}
          </Izgara>
        </Kapsayici>

        {/* Gövde: kısaca kartı + okuma sütunu */}
        <Kapsayici className="py-(--mf-bolum-kucuk)">
          <Izgara className="gap-y-10">
            <aside
              aria-labelledby="kisaca-baslik"
              className="col-span-full md:col-span-10 lg:sticky lg:top-24 lg:col-span-3 lg:self-start"
            >
              <div className="max-w-[62ch] rounded-kart bg-tas p-5 md:p-6">
                <p id="kisaca-baslik" className="m-0 mb-4 text-small font-[700] text-grafit">
                  Kısaca
                </p>
                <dl className="m-0 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-1">
                  {hizmet.bilgiler.map(({ etiket, deger }) => (
                    <div key={etiket}>
                      <dt className="text-small text-grafit-2">{etiket}</dt>
                      <dd className="m-0 mt-0.5 font-[600] text-grafit">{deger}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>

            <div className="col-span-full min-w-0 md:col-span-10 lg:col-span-7 lg:col-start-5">
              <div className="mf-yazi max-w-[62ch]">
                {hizmet.bolumler.map((bolum, i) => (
                  <section
                    key={bolum.baslik}
                    id={`bolum-${i + 1}`}
                    aria-labelledby={`bolum-${i + 1}-baslik`}
                    className={i === 0 ? '[&>h2]:mt-0!' : undefined}
                  >
                    <h2 id={`bolum-${i + 1}-baslik`}>{bolum.baslik}</h2>
                    {bolum.paragraflar?.map((paragraf) => (
                      <p key={paragraf}>{paragraf}</p>
                    ))}
                    {bolum.maddeler && (
                      <ul>
                        {bolum.maddeler.map((madde) => (
                          <li key={madde}>{madde}</li>
                        ))}
                      </ul>
                    )}
                    {bolum.bantlar && (
                      <div className="mt-6 grid gap-2">
                        {bolum.bantlar.map((bant) => (
                          <div key={bant.ad} className="rounded-kart bg-tas p-5 md:p-6">
                            <h3 className={KART_BASLIK}>
                              {bant.ad} <span className="font-[400] text-grafit-2">· {bant.olcu}</span>
                            </h3>
                            <p className="m-0 mt-2 text-grafit-2">{bant.ornek}</p>
                            <p className="m-0 mt-2 text-small text-sis">{bant.teslim}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}

                <section id="sikca-sorulanlar" aria-labelledby="sikca-sorulanlar-baslik">
                  <h2 id="sikca-sorulanlar-baslik">Sıkça sorulanlar</h2>
                  <div className="mt-6 grid gap-2">
                    {hizmet.sorular.map((sss) => (
                      <div key={sss.soru} className="rounded-kart bg-tas p-5 md:p-6">
                        <h3 className={KART_BASLIK}>{sss.soru}</h3>
                        <p className="m-0 mt-2 text-grafit-2">{sss.cevap}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {rehber && (
                  <section id="rehberden" aria-labelledby="rehberden-baslik">
                    <h2 id="rehberden-baslik">Rehberden</h2>
                    <div className="mt-6">
                      <YaziSatiri yazi={rehber} />
                    </div>
                  </section>
                )}
              </div>

              {/* Tek, sakin teklif çağrısı */}
              <div className="mt-(--mf-bolum-kucuk) max-w-[62ch] rounded-panel bg-recine-acik p-6 md:p-8">
                <p className="m-0 text-lead font-[600] text-grafit">{hizmet.cagri}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Buton href={wa}>
                    <Ikon ad="whatsapp" />
                    WhatsApp’tan yazın
                  </Buton>
                  <Buton href="/#order" tur="cerceve">
                    Teklif isteyin
                  </Buton>
                </div>
              </div>
            </div>
          </Izgara>
        </Kapsayici>
      </article>

      <Bolum bosluk="kucuk" baslikId="diger-isler-baslik" icClassName="gap-y-6">
        <div className="col-span-full flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="diger-isler-baslik" className="m-0 text-h2 font-[700]">
            Diğer <em className="mf-italik">sayfalar</em>
          </h2>
          <MetinBaglanti to="/magaza">Mağazaya bakın</MetinBaglanti>
        </div>
        {/* Beş kart: lg'de 3 + 2, md'de 2 + 2 + 1 (sonuncu tam genişlik) */}
        <div className="col-span-full grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-6">
          {digerleri.map((h, i) => (
            <div key={h.slug} className={`last:md:max-lg:col-span-2 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
              <HizmetKarti hizmet={h} />
            </div>
          ))}
        </div>
      </Bolum>
    </SayfaIskeleti>
  )
}
