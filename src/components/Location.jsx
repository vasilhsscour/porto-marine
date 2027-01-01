import { useState } from 'react'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import OpenStatus from './OpenStatus'
import SectionTitle from './SectionTitle'

// Σταθερή συνάρτηση: εστιάζει μία φορά, όταν εμφανιστεί ο χάρτης
const focusOnMount = (el) => el?.focus()

export default function Location() {
  const { t, pick, lang } = useLang()
  // Ο χάρτης της Google φορτώνει μόνο με πάτημα: πριν από αυτό δεν στέλνεται τίποτα στην Google
  const [showMap, setShowMap] = useState(false)
  // Ο χάρτης δείχνει την καρτέλα του μαγαζιού (όνομα, βαθμολογία), όχι σκέτο σημείο.
  // Το hl κάνει τον χάρτη να εμφανίζεται στη γλώσσα της σελίδας.
  const embedSrc = `${info.mapsUrl}&hl=${lang}&output=embed`

  return (
    <section id="location" className="py-14 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <SectionTitle className="mb-6">{t('location.title')}</SectionTitle>
          <address className="mb-2 text-lg font-medium not-italic">
            {info.address[lang] ? `${info.address[lang]}, ` : ''}
            {t('area.line')}
          </address>
          <p className="mb-6">{t('location.near')}</p>
          <h3 className="mb-2 text-xl font-bold">{t('location.hours')}</h3>
          <OpenStatus className="mb-3 bg-harbor text-white" />
          <Hours className="mb-7" timeClassName="font-bold" />
          <a
            href={info.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-harbor"
          >
            {t('location.directions')}
          </a>
        </div>

        <div>
          <dl className="mb-8 text-xl">
            {info.distances.map((d) => (
              <div key={d.place.el} className="flex justify-between gap-5 border-b border-line py-3">
                <dt>{pick(d.place)}</dt>
                <dd className="font-bold whitespace-nowrap">{t('location.minutes', { n: d.minutes })}</dd>
              </div>
            ))}
          </dl>
          <div className="h-80 bg-harbor">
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
                className="btn btn-lemon"
              >
                {t('location.mapShow')}
              </button>
              <p className="max-w-xs text-base text-white/85">{t('location.mapNote')}</p>
            </div>
          )}
          </div>
        </div>
      </div>
    </section>
  )
}