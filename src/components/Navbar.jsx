import { useEffect, useState } from 'react'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import LangSwitch from './LangSwitch'

// Το «Μενού» ανοίγει τη δική του σελίδα (/menu/), τα υπόλοιπα είναι ενότητες της αρχικής
const links = [
  { id: 'menu', key: 'nav.menu', page: true },
  { id: 'day', key: 'nav.day' },
  { id: 'about', key: 'nav.about' },
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'location', key: 'nav.location' },
]

// page: 'home' (αρχική) ή 'menu' (σελίδα μενού: τα links οδηγούν στην αρχική)
export default function Navbar({ page = 'home' }) {
  const { t, lang } = useLang()
  const home = lang === 'en' ? '/en/' : '/'
  const isHome = page === 'home'
  const hrefOf = (l) => (l.page ? `${home}menu/` : isHome ? `#${l.id}` : `${home}#${l.id}`)
  const [open, setOpen] = useState(false)

  // Το μενού του κινητού κλείνει και με το πλήκτρο Esc
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white text-harbor">
      <div className="relative flex h-16 items-center justify-between gap-6 px-5 md:px-10 lg:px-14">
        <a href={isHome ? '#top' : home} className="font-head text-[2.1rem] leading-none font-extrabold">
          {info.name}
        </a>

        <div className="flex items-center gap-2 lg:order-last">
          <LangSwitch />
          <button
            className="-mr-2 grid size-11 cursor-pointer place-content-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={t('nav.openMenu')}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </button>
        </div>

        <nav
          id="nav-links"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col border-b border-line bg-white px-5 pb-5 font-semibold shadow-lg md:px-10 lg:static lg:ml-auto lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:p-0 lg:shadow-none`}
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={hrefOf(l)}
              onClick={() => setOpen(false)}
              aria-current={l.id === page ? 'page' : undefined}
              className="border-b border-line py-3 decoration-2 underline-offset-8 last:border-0 hover:underline aria-[current]:underline lg:border-0 lg:py-2"
            >
              {t(l.key)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
