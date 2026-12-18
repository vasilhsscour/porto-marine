import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Footer from './Footer'

// Σελίδα 404: όταν κάποιος ανοίγει διεύθυνση που δεν υπάρχει (π.χ. παλιό ή λάθος link).
// Το Netlify τη δείχνει αυτόματα (dist/404.html, και dist/en/404.html για το /en/…).
export default function NotFoundPage() {
  const { lang, t } = useLang()
  const home = lang === 'en' ? '/en/' : '/'
  const other = lang === 'en' ? { href: '/', label: 'Ελληνικά', code: 'el' } : { href: '/en/', label: 'English', code: 'en' }

  const btn = 'inline-block rounded-full px-6 py-3 font-bold transition-colors'

  return (
    <>
      <header className="bg-harbor text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href={home} className="font-head text-xl font-bold" title={t('footer.home')}>
            {info.name}
          </a>
          <a
            href={other.href}
            hrefLang={other.code}
            lang={other.code}
            className="rounded-full border border-white/40 px-3 py-2 text-xs font-bold hover:text-sand"
          >
            {other.label}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
        <p className="font-head text-7xl font-bold text-brass md:text-8xl">404</p>
        <h1 className="mt-4 font-head text-3xl font-bold md:text-4xl">{t('notFound.title')}</h1>
        <span aria-hidden="true" className="mx-auto mt-4 mb-6 block h-0.5 w-14 bg-brass" />
        <p className="mx-auto mb-10 max-w-prose text-harbor/80">{t('notFound.text')}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <a href={home} className={`${btn} bg-brass text-white hover:bg-[#9d7a2e]`}>
            {t('notFound.home')}
          </a>
          <a href={`${home}menu/`} className={`${btn} border-2 border-harbor/70 px-6 py-2.5 hover:bg-harbor hover:text-white`}>
            {t('nav.menu')}
          </a>
          {info.phones[0] && (
            <a
              href={`tel:${info.phones[0].replace(/\s/g, '')}`}
              className={`${btn} border-2 border-harbor/70 px-6 py-2.5 hover:bg-harbor hover:text-white`}
            >
              {t('nav.call')}
            </a>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
