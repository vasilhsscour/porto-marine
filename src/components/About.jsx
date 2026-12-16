import { useLang } from '../i18n/useLang'

export default function About() {
  const { t } = useLang()

  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:py-28"
    >
      <div>
        <h2 className="mb-5 font-head text-3xl font-bold md:text-4xl">{t('about.title')}</h2>
        {/* TODO: αντικατέστησε τα κείμενα στο src/i18n/translations.js (about.p1, about.p2) */}
        <p className="mb-4 max-w-prose">{t('about.p1')}</p>
        <p className="max-w-prose">{t('about.p2')}</p>
      </div>

      <img
        src="/images/about.jpg"
        alt={t('about.imgAlt')}
        loading="lazy"
        className="aspect-4/3 w-full rounded-2xl bg-harbor/10 object-cover"
      />
    </section>
  )
}