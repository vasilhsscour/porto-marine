import info from '../data/info'
import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

export default function About() {
  const { t } = useLang()

  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:py-28"
    >
      <div>
        <SectionTitle className="mb-6">{t('about.title')}</SectionTitle>
        {/* TODO: αντικατέστησε τα κείμενα στο src/i18n/translations.js (about.p1, about.p2) */}
        <p className="mb-4 max-w-prose">{t('about.p1')}</p>
        <p className="max-w-prose">
          {t('about.p2', { open: info.hours.open, close: info.hours.close })}
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-brass/60"
        />
        <img
          src="/images/porto-marine-outdoor-dining-white-chairs.webp"
          alt={t('about.imgAlt')}
          loading="lazy"
          className="relative aspect-4/3 w-full rounded-2xl bg-harbor/10 object-cover shadow-xl"
        />
      </div>
    </section>
  )
}