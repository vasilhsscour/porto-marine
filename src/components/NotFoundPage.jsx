import info from '../data/info'
import { useLang } from '../i18n/useLang'
import Footer from './Footer'

// Σελίδα 404: όταν κάποιος ανοίγει διεύθυνση που δεν υπάρχει (π.χ. παλιό ή λάθος link).
// Το Netlify τη δείχνει αυτόματα (dist/404.html). Η γλώσσα βγαίνει από τη γλώσσα του browser
// (src/notfound.jsx) και το κουμπί πάνω δεξιά την αλλάζει στην ίδια σελίδα (onSwitchLang).
export default function NotFoundPage({ onSwitchLang }) {
  const { lang, t } = useLang()
  const home = lang === 'en' ? '/en/' : '/'
  const other = lang === 'en' ? { label: 'Ελληνικά', code: 'el' } : { label: 'English', code: 'en' }

  return (
    <>
      <header className="border-b border-line bg-white text-harbor">
        <div className="flex h-16 items-center justify-between px-5 md:px-10 lg:px-14">
          <a href={home} className="font-head text-[2.1rem] leading-none font-extrabold" title={t('footer.home')}>
            {info.name}
          </a>
          <button
            type="button"
            lang={other.code}
            onClick={onSwitchLang}
            className="cursor-pointer rounded-md border border-harbor px-3 py-2 text-sm font-bold hover:bg-mist"
          >
            {other.label}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
        <p className="display text-9xl text-harbor">404</p>
        <h1 className="display mt-4 mb-6 text-5xl text-harbor md:text-6xl">{t('notFound.title')}</h1>
        <p className="mx-auto mb-10 max-w-prose">{t('notFound.text')}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <a href={home} className="btn btn-lemon hover:border-harbor">
            {t('notFound.home')}
          </a>
          <a href={`${home}menu/`} className="btn btn-line">
            {t('nav.menu')}
          </a>
          {info.phones[0] && (
            <a
              href={`tel:${info.phones[0].replace(/\s/g, '')}`}
              className="btn btn-line"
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
