import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

export default function About() {
  const { t } = useLang()

  return (
    <section
      id="about"
      className="wrap grid gap-x-14 py-14 md:grid-cols-2 md:grid-rows-[auto_1fr] md:py-24"
    >
      <div>
        <SectionTitle className="mb-6">{t('about.title')}</SectionTitle>
        {/* Τα κείμενα είναι στο src/i18n/translations.js (about.p1 – about.p4) */}
        <p className="mb-4 max-w-prose">{t('about.p1')}</p>
      </div>

      {/* Στο κινητό η φωτογραφία μπαίνει μετά την πρώτη παράγραφο, στον υπολογιστή δεξιά από όλο το κείμενο */}
      <img
        src="/images/porto-marine-outdoor-dining-white-chairs.webp"
        srcSet="/images/porto-marine-outdoor-dining-white-chairs-600.webp 600w, /images/porto-marine-outdoor-dining-white-chairs.webp 1200w"
        sizes="(min-width: 768px) 560px, 100vw"
        alt={t('about.imgAlt')}
        loading="lazy"
        className="mt-3 mb-7 aspect-3/2 w-full bg-mist object-cover md:col-start-2 md:row-span-2 md:my-0 md:self-center"
      />

      <div>
        {['about.p2', 'about.p3', 'about.p4'].map((k) => (
          <p key={k} className="mb-4 max-w-prose">
            {t(k)}
          </p>
        ))}
      </div>
    </section>
  )
}
