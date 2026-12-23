import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import OpenStatus from './OpenStatus'
import SectionTitle from './SectionTitle'

export default function Location() {
  const { t, lang } = useLang()
  // Ο χάρτης δείχνει την καρτέλα του μαγαζιού (όνομα, βαθμολογία), όχι σκέτο σημείο.
  // Το hl κάνει τον χάρτη να εμφανίζεται στη γλώσσα της σελίδας.
  const embedSrc = `${info.mapsUrl}&hl=${lang}&output=embed`

  return (
    <section id="location" className="bg-sand/25 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-5 md:items-center">
        <div className="md:col-span-2">
          <SectionTitle className="mb-6">{t('location.title')}</SectionTitle>
          <address className="mb-2 text-lg font-medium not-italic">
            {info.address[lang] ? `${info.address[lang]}, ` : ''}
            {t('area.line')}
          </address>
          <p className="mb-2 text-harbor/80">{t('location.near')}</p>
          <h3 className="mb-2 font-bold">{t('location.hours')}</h3>
          <OpenStatus className="mb-3 -ml-3 bg-harbor/5" />
          <Hours className="mb-6 text-harbor/80" timeClassName="font-medium text-harbor" />
          <a
            href={info.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-brass-deep px-6 py-3 font-bold text-white transition-colors hover:bg-[#6e521a]"
          >
            {t('location.directions')}
          </a>
        </div>

        <iframe
          key={lang}
          title={t('location.mapTitle')}
          src={embedSrc}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-2xl border-0 bg-harbor/10 shadow-xl md:col-span-3 md:h-112"
        />
      </div>
    </section>
  )
}