import { useState } from 'react'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import OpenStatus from './OpenStatus'
import SectionTitle from './SectionTitle'

// Σταθερή συνάρτηση: εστιάζει μία φορά, όταν εμφανιστεί ο χάρτης
const focusOnMount = (el) => el?.focus()

export default function Location() {
  const { t, lang } = useLang()
  // Ο χάρτης της Google φορτώνει μόνο με πάτημα: πριν από αυτό δεν στέλνεται τίποτα στην Google
  const [showMap, setShowMap] = useState(false)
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

        <div className="h-80 overflow-hidden rounded-2xl bg-harbor shadow-xl md:col-span-3 md:h-112">
          {showMap ? (
            <iframe
              key={lang}
              title={t('location.mapTitle')}
              src={embedSrc}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              // Το κουμπί εξαφανίζεται μόλις πατηθεί, οπότε η εστίαση περνά στον χάρτη
              ref={focusOnMount}
              tabIndex={0}
              className="size-full border-0"
            />
          ) : (
            <div className="grid size-full place-content-center justify-items-center gap-4 px-6 text-center text-white">
              <button
                type="button"
                onClick={() => setShowMap(true)}
                className="cursor-pointer rounded-full bg-sand px-6 py-3 font-bold text-harbor transition-colors hover:bg-white"
              >
                {t('location.mapShow')}
              </button>
              <p className="max-w-xs text-sm text-white/80">{t('location.mapNote')}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}