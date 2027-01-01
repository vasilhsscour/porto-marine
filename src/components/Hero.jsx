import day from '../data/day'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import OpenStatus from './OpenStatus'
import Photo from './Photo'

// Πρώτη οθόνη: τίτλος, κράτηση, μενού, και από κάτω η κίτρινη λωρίδα με το σημερινό ωράριο
export default function Hero() {
  const { t, lang } = useLang()
  const phone = info.phones[0]

  return (
    <>
      <section id="top" className="grid bg-harbor text-white lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col justify-end px-5 py-10 md:px-10 md:py-16 lg:px-14 lg:py-20">
          <h1>
            <span className="display block text-[clamp(4.25rem,9.4vw,8.25rem)] leading-[0.88]">{t('hero.title')}</span>
            <span className="mt-6 block max-w-[36ch] text-xl text-pretty text-white/85">{t('hero.tagline')}</span>
          </h1>
          <div className="mt-7 flex flex-wrap gap-3">
            {phone && (
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="btn btn-lemon">
                {t('hero.book')}: {phone.replace('+30 ', '')}
              </a>
            )}
            <a href={`${lang === 'en' ? '/en/' : '/'}menu/`} className="btn btn-line">
              {t('hero.cta')}
            </a>
          </div>
        </div>
        <Photo
          photo={day.hero}
          loading="eager"
          className="h-[clamp(20rem,52vw,42.5rem)] w-full object-cover lg:h-full lg:max-h-[46rem] lg:min-h-[34rem]"
        />
      </section>

      <section aria-label={t('location.hours')} className="bg-lemon py-4 text-base font-semibold">
        <div className="wrap flex max-w-none flex-wrap items-center gap-x-6 gap-y-2">
          <OpenStatus className="bg-harbor text-white" />
          <Hours limit={1} inline />
          <a href="#location" className="py-1 underline underline-offset-4 lg:ml-auto">
            {t('footer.allHours')}
          </a>
        </div>
      </section>
    </>
  )
}
