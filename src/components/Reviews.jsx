import info from '../data/info'
import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'
import SocialIcon from './SocialIcon'

// Links προς τις κριτικές (TripAdvisor, Google). Δεν δείχνουμε βαθμολογίες ή κείμενα κριτικών εδώ:
// μένουν στις πλατφόρμες, για να είναι πάντα ενημερωμένα και αληθινά.
const sources = [
  { name: 'tripadvisor', label: 'reviews.tripadvisor', href: info.social.tripadvisor },
  { name: 'google', label: 'reviews.google', href: info.social.google },
].filter((s) => s.href)

export default function Reviews() {
  const { t } = useLang()
  if (sources.length === 0) return null

  return (
    <section id="reviews" className="bg-harbor py-16 text-white md:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center">
        <div>
          <SectionTitle className="mb-5">{t('reviews.title')}</SectionTitle>
          <p className="max-w-prose text-white/80">{t('reviews.text')}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:max-w-md lg:justify-self-end">
          {sources.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-4 rounded-2xl border border-white/25 p-5 transition-colors hover:border-sand hover:bg-white/5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sand text-harbor">
                  <SocialIcon name={s.name} className="size-6" />
                </span>
                <span>
                  <span className="block font-bold">{t(s.label)}</span>
                  <span className="text-sm text-sand underline underline-offset-4">{t('reviews.write')} →</span>
                </span>
              </a>
            </li>
          ))}
          {info.reviewUrl && (
            <li className="sm:col-span-2 md:col-span-1">
              <a
                href={info.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-sand px-6 py-3 font-bold text-harbor transition-colors hover:bg-white"
              >
                <span aria-hidden="true">★</span> {t('reviews.leaveGoogle')}
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
