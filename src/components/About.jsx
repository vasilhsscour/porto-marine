import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

export default function About() {
  const { t } = useLang()

  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-x-12 px-5 py-20 md:grid-cols-2 md:grid-rows-[auto_1fr] md:py-28"
    >
      <div>
        <SectionTitle className="mb-6">{t('about.title')}</SectionTitle>
        {/* Τα κείμενα είναι στο src/i18n/translations.js (about.p1 – about.p4, about.slogan) */}
        <p className="mb-4 max-w-prose">{t('about.p1')}</p>
      </div>

      {/* Στο κινητό η φωτογραφία μπαίνει μετά την πρώτη παράγραφο, στον υπολογιστή δεξιά από όλο το κείμενο */}
      <div className="relative mt-4 mb-10 md:col-start-2 md:row-span-2 md:my-0 md:self-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-brass/60"
        />
        <img
          src="/images/porto-marine-outdoor-dining-white-chairs.webp"
          srcSet="/images/porto-marine-outdoor-dining-white-chairs-600.webp 600w, /images/porto-marine-outdoor-dining-white-chairs.webp 1200w"
          sizes="(min-width: 768px) 540px, 100vw"
          alt={t('about.imgAlt')}
          loading="lazy"
          className="relative aspect-4/3 w-full rounded-2xl bg-harbor/10 object-cover shadow-xl"
        />
      </div>

      <div>
        {['about.p2', 'about.p3', 'about.p4'].map((k) => (
          <p key={k} className="mb-4 max-w-prose">
            {t(k)}
          </p>
        ))}
        <p className="mt-6 max-w-prose font-head text-lg text-brass-deep italic">{t('about.slogan')}</p>
      </div>
    </section>
  )
}