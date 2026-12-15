import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'Σχετικά' },
  { href: '#gallery', label: 'Φωτογραφίες' },
  { href: '#menu', label: 'Μενού' },
  { href: '#location', label: 'Τοποθεσία' },
  { href: '#contact', label: 'Επικοινωνία' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
        scrolled || open ? 'bg-harbor' : 'bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-head text-xl font-bold">
          Porto Marine
        </a>

        <button
          className="grid size-11 place-content-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label="Άνοιγμα μενού πλοήγησης"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>

        <nav
          id="nav-links"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col bg-harbor px-5 pb-5 md:static md:flex md:flex-row md:items-center md:gap-7 md:bg-transparent md:p-0`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 font-medium hover:text-sand md:py-0"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+300000000000"
            className="mt-2 rounded-full border border-sand px-4 py-2.5 text-center font-medium hover:bg-sand hover:text-harbor md:mt-0 md:py-2"
          >
            Κάλεσέ μας
          </a>
        </nav>
      </div>
    </header>
  )
}