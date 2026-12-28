import { Link } from 'react-router-dom'
import Ikon from '../temel/Ikon'

// OzelFigurKutusu: mağazaya gelen ziyaretçiyi /kisiye-ozel-figur sayfasına taşıyan kutu. Kutunun tamamı tek bağlantı.
// Mağaza listesinde filtrelerin üstünde, ürün sayfasında bilgi kartının içinde durur. Düzeni ekrana değil bulunduğu yerin
// genişliğine göre değişir (@container): darda bağlantı metnin altında, genişte sağda dolu hap;
// 272 px'ten darda (768 px tablette ürün kartı, 320 px telefon) görsel gizlenir, yoksa metin sütunu çok incelir.
// Boya sözü vermez: standart teslim boyasızdır, boya ayrıca konuşulur (src/data/hizmetler.js).
// Görsel gerçek bir teslimat fotoğrafıyla değişirse "Temsili görsel" notu kaldırılır.
export default function OzelFigurKutusu({ className = '' }) {
  return (
    <div className={`@container ${className}`}>
      <Link
        to="/kisiye-ozel-figur"
        className="group flex items-center gap-4 rounded-kart bg-recine-acik p-2.5 pr-4 text-grafit no-underline transition-shadow duration-(--mf-sure-orta) ease-mf hover:shadow-kart @max-[17rem]:p-5 @2xl:gap-6 @2xl:pr-6"
      >
        <div className="w-24 flex-none self-start @max-[17rem]:hidden @2xl:w-28 @2xl:self-center">
          <img
            src="/blog/kisiye-ozel-figur-kare.webp"
            alt=""
            width="320"
            height="320"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full rounded-[calc(var(--mf-r-kart)-0.5rem)]"
          />
          <p className="m-0 mt-1.5 text-center text-small leading-[1.2] text-sis @2xl:hidden">Temsili görsel</p>
        </div>
        <div className="min-w-0 flex-1 @2xl:flex @2xl:items-center @2xl:justify-between @2xl:gap-8">
          <div>
            <p className="m-0 text-[1.0625rem] leading-[1.2] font-[700] tracking-[-0.02em] @2xl:text-h3">
              Kendi figürünüzü ister misiniz?
            </p>
            <p className="m-0 mt-1.5 text-small text-grafit-2 @2xl:text-[1rem]">
              Fotoğrafınızı gönderin, modeli biz hazırlayalım. Siz onaylamadan baskıya geçmiyoruz.
            </p>
            <p className="m-0 mt-1 hidden text-small text-sis @2xl:block">Temsili görsel</p>
          </div>
          <span className="mt-2 inline-flex items-center gap-2 text-small font-[600] text-recine-koyu @2xl:mt-0 @2xl:min-h-12 @2xl:flex-none @2xl:rounded-hap @2xl:bg-grafit @2xl:px-6 @2xl:text-[0.9375rem] @2xl:text-kirec @2xl:transition-colors @2xl:duration-(--mf-sure-hizli) @2xl:group-hover:bg-recine-koyu">
            Nasıl yapılıyor?
            <Ikon ad="ok" boyut={16} />
          </span>
        </div>
      </Link>
    </div>
  )
}
