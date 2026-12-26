import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import info from '../data/info'
import menu from '../data/menu.json'
import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

const notes = [
  { icon: 'leaf', title: 'menu.localTitle', text: 'menu.local' },
  { icon: 'info', title: 'menu.allergyTitle', text: 'menu.allergy' },
]

function NoteIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      {name === 'leaf' ? (
        <>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </>
      )}
    </svg>
  )
}

// Η κατηγορία από τη διεύθυνση, π.χ. /menu/#thalassina ανοίγει τα «Θαλασσινά».
// Στο prerender (build) δεν υπάρχει διεύθυνση: ξεκινά από την πρώτη κατηγορία.
const subscribeHash = (cb) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const getHash = () => window.location.hash.slice(1)
const noHash = () => ''

// Ολόκληρο το μενού (σελίδα /menu/)
export default function Menu() {
  const { t, pick, lang } = useLang()
  const cats = menu.categories
  const hash = useSyncExternalStore(subscribeHash, getHash, noHash)
  const [picked, setPicked] = useState(null)
  const active = picked ?? cats.find((c) => c.id === hash)?.id ?? cats[0].id
  const tabRefs = useRef({})
  const sectionRef = useRef(null)

  // Αλλαγή κατηγορίας: η καρτέλα έρχεται σε θέα στη λίστα και, αν έχουμε κατέβει
  // χαμηλά στο μενού, η σελίδα ανεβαίνει στην αρχή του μενού για να φαίνεται η νέα κατηγορία.
  const select = (id) => {
    setPicked(id)
    // Η διεύθυνση δείχνει την κατηγορία, για να μπορεί να μοιραστεί (χωρίς να κουνηθεί η σελίδα)
    window.history.replaceState(null, '', `#${id}`)
    tabRefs.current[id]?.scrollIntoView({ block: 'nearest', inline: 'center' })
    if (sectionRef.current && sectionRef.current.getBoundingClientRect().top < 0) {
      sectionRef.current.scrollIntoView()
    }
  }

  const formatPrice = useMemo(() => {
    const euro = new Intl.NumberFormat(lang === 'el' ? 'el-GR' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
    })
    return (p) =>
      p == null ? '—' : Array.isArray(p) ? p.map((n) => euro.format(n)).join(' / ') : euro.format(p)
  }, [lang])

  const onKeyDown = (e) => {
    const i = cats.findIndex((c) => c.id === active)
    let next
    if (e.key === 'ArrowRight') next = (i + 1) % cats.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + cats.length) % cats.length
    else return
    e.preventDefault()
    const id = cats[next].id
    select(id)
    tabRefs.current[id]?.focus()
  }

  return (
    <section id="menu" ref={sectionRef} className="mx-auto max-w-6xl px-5 pt-28 pb-20 md:pt-32 md:pb-28">
      <SectionTitle className="mb-4" as="h1">
        {t('menu.title')}
      </SectionTitle>
      <p className="mb-6 max-w-prose text-harbor/80">{t('menuPage.intro')}</p>

      {/* Οι κατηγορίες μένουν κολλημένες κάτω από το navbar όσο διαβάζετε το μενού */}
      <div className="sticky top-16 z-30 -mx-5 bg-foam/95 backdrop-blur">
        <div
          id="menu-tabs"
          role="tablist"
          aria-label={t('menu.tabs')}
          onKeyDown={onKeyDown}
          className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none]"
        >
          {cats.map((c) => (
            <button
              key={c.id}
              ref={(el) => (tabRefs.current[c.id] = el)}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={c.id === active}
              aria-controls={`menu-panel-${c.id}`}
              tabIndex={c.id === active ? 0 : -1}
              onClick={() => select(c.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                c.id === active
                  ? 'border-harbor bg-harbor text-white'
                  : 'border-harbor/25 hover:border-harbor'
              }`}
            >
              {pick(c.name)}
            </button>
          ))}
        </div>
        {/* Στο κινητό: σκίαση δεξιά, για να φαίνεται ότι υπάρχουν κι άλλες κατηγορίες */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-foam to-transparent md:hidden"
        />
      </div>
      <p className="mt-1 text-xs text-harbor/75 md:hidden">{t('menu.scrollHint')} →</p>

      {/* Όλες οι κατηγορίες υπάρχουν στη σελίδα (για Google και AI). Φαίνεται μόνο η επιλεγμένη. */}
      {cats.map((c) => (
        <div
          key={c.id}
          role="tabpanel"
          id={`menu-panel-${c.id}`}
          aria-labelledby={`tab-${c.id}`}
          hidden={c.id !== active}
          className="mt-6 rounded-md border-t-4 border-brass bg-paper p-6 shadow-md ring-1 ring-harbor/10 md:p-10"
        >
          <h2 className="sr-only">{pick(c.name)}</h2>
          {c.note && <p className="mb-6 text-sm text-harbor/70 italic">{pick(c.note)}</p>}

          <ul className="grid gap-x-14 gap-y-6 md:grid-cols-2">
            {c.items.map((item) => (
              <li key={item.name.el}>
                <div className="flex items-baseline gap-2">
                  <h3 className="font-medium">{pick(item.name)}</h3>
                  <span
                    aria-hidden="true"
                    className="-translate-y-0.5 flex-1 border-b border-dotted border-harbor/30"
                  />
                  <span className="font-bold whitespace-nowrap">{formatPrice(item.price)}</span>
                </div>
                {item.size && <p className="text-sm font-medium text-harbor/70">{pick(item.size)}</p>}
                {item.desc && <p className="text-sm text-harbor/70">{pick(item.desc)}</p>}
                {item.frozen && <p className="text-sm text-harbor/70 italic">({pick(item.frozen)})</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {notes.map((n) => (
          <div
            key={n.icon}
            className="flex gap-4 rounded-md bg-paper p-5 shadow-sm ring-1 ring-harbor/10"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sand/40 text-harbor">
              <NoteIcon name={n.icon} />
            </span>
            <div>
              <h2 className="mb-1 font-head font-bold">{t(n.title)}</h2>
              <p className="text-sm text-harbor/80">{t(n.text)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Υποχρεωτικές σημειώσεις, όπως στον τυπωμένο κατάλογο */}
      <div className="mt-8 space-y-1 text-sm text-harbor/75">
        <p>{t('menu.legal1')}</p>
        <p>{t('menu.legal2')}</p>
        <p>{t('menu.legal3')}</p>
        <p>
          {t('menu.legalResponsible')}: {info.legal.name[lang]}, {info.phones.join(', ')}
        </p>
      </div>
    </section>
  )
}
