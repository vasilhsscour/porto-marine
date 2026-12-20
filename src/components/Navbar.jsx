import { useEffect, useState } from 'react'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import LangSwitch from './LangSwitch'

// Το «Μενού» ανοίγει τη δική του σελίδα (/menu/), τα υπόλοιπα είναι ενότητες της αρχικής
const links = [
  { id: 'about', key: 'nav.about' },
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'menu', key: 'nav.menu', page: true },
  { id: 'location', key: 'nav.location' },
  { id: 'contact', key: 'nav.contact' },
]
// Σειρά ενοτήτων στη σελίδα. Όσες δεν έχουν δικό τους link μετράνε ως η προηγούμενη ενότητα.
const sectionIds = ['about', 'gallery', 'menu', 'reviews', 'location', 'faq', 'contact']
const parentOf = { reviews: 'menu', faq: 'location' }

// page: 'home' (αρχική) ή 'menu' (σελίδα μενού: σταθερό σκούρο φόντο, links προς την αρχική)
export default function Navbar({ page = 'home' }) {
  const { t, lang } = useLang()
  const home = lang === 'en' ? '/en/' : '/'
  const isHome = page === 'home'
  const hrefOf = (l) => (l.page ? `${home}menu/` : isHome ? `#${l.id}` : `${home}#${l.id}`)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null)

  // Το μενού του κινητού κλείνει και με το πλήκτρο Esc
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!isHome) return
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const line = window.innerHeight * 0.35
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = null
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (atBottom) current = 'contact'
      setActive(parentOf[current] ?? current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isHome])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        scrolled || open || !isHome ? 'bg-harbor shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href={isHome ? '#top' : home} className="font-head text-xl font-bold">
          {info.name}
        </a>

        <div className="flex items-center gap-2 md:order-last">
          <LangSwitch />
          <button
            className="grid size-11 place-content-center gap-1.5 md:hidden"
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
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-1 bg-harbor px-5 pb-5 shadow-md md:static md:flex md:flex-row md:items-center md:gap-2 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map((l) => {
            const isActive = isHome ? active === l.id : l.id === page
            return (
              <a
                key={l.id}
                href={hrefOf(l)}
                onClick={() => setOpen(false)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-lg border px-4 py-3 font-medium transition-colors md:rounded-full md:py-1.5 ${
                  isActive ? 'border-sand' : 'border-transparent hover:text-sand'
                }`}
              >
                {t(l.key)}
              </a>
            )
          })}
          {info.phones[0] && (
            <a
              href={`tel:${info.phones[0].replace(/\s/g, '')}`}
              className="mt-2 rounded-full bg-brass-deep px-4 py-2.5 text-center font-medium text-white transition-colors hover:bg-[#6e521a] md:mt-0 md:ml-2 md:py-2"
            >
              {t('nav.call')}
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}