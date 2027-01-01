import info from '../data/info'
import { legalParts } from '../data/legal'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import SocialIcon from './SocialIcon'

const socials = [
  { name: 'facebook', label: 'Facebook', href: info.social.facebook },
  { name: 'instagram', label: 'Instagram', href: info.social.instagram },
  { name: 'tripadvisor', label: 'TripAdvisor', href: info.social.tripadvisor },
  { name: 'google', label: 'Google', href: info.social.google },
].filter((s) => s.href) // όσα links είναι κενά δεν εμφανίζονται

// inline-block + py-1: μεγαλύτερη περιοχή για το δάχτυλο στο κινητό
const linkClass = 'inline-block py-1 underline underline-offset-4 hover:text-lemon'

export default function Footer() {
  const { t, lang } = useLang()
  const hasContact = info.phones.length > 0 || info.email

  return (
    <footer id="contact" className="bg-harbor text-white/85">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="display mb-4 max-w-[12ch] text-[2.5rem] leading-none text-white">{t('footer.slogan')}</p>
          <p className="max-w-[28ch]">{t('footer.tagline')}</p>
          <address className="mt-3 not-italic">
            {info.address[lang] ? `${info.address[lang]}, ` : ''}
            {t('area.line')}
          </address>
        </div>

        <div>
          <h2 className="mb-3 font-bold text-white">{t('footer.hours')}</h2>
          <Hours timeClassName="text-white" limit={1} />
          <a href={`${lang === 'en' ? '/en/' : '/'}#location`} className={`mt-1 ${linkClass}`}>
            {t('footer.allHours')}
          </a>
        </div>

        {hasContact && (
          <div>
            <h2 className="mb-3 font-bold text-white">{t('footer.contact')}</h2>
            <ul className="space-y-1">
              {info.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, '')}`} className={`${linkClass} whitespace-nowrap`}>
                    {p}
                  </a>
                </li>
              ))}
              {info.email && (
                <li>
                  <a href={`mailto:${info.email}`} className={`${linkClass} break-all`}>
                    {info.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}

        <div>
          <h2 className="mb-3 font-bold text-white">{t('footer.findUs')}</h2>
          <ul className="flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-11 place-items-center rounded-md border border-white/50 text-white transition-colors hover:border-lemon hover:bg-lemon hover:text-ink"
                >
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="border-t border-white/20 px-5 pt-5 text-center text-base">
        {legalParts(lang).join(' · ')}
      </p>
      <p className="px-5 pt-1 pb-5 text-center text-base">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {info.name}. {t('footer.rights')}
        <span aria-hidden="true"> · </span>
        <a href={t('privacy.href')} className="inline-block py-1 underline underline-offset-4 hover:text-lemon">
          {t('privacy.link')}
        </a>
      </p>
    </footer>
  )
}