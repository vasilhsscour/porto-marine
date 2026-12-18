import faq from '../data/faq'
import { useLang } from '../i18n/useLang'
import Hours from './Hours'
import SectionTitle from './SectionTitle'

// Συχνές ερωτήσεις (κείμενα στο src/data/faq.js). Οι απαντήσεις υπάρχουν πάντα στο HTML,
// ακόμα και κλειστές, ώστε να τις διαβάζουν η Google και τα AI.
// Μόνο μία ερώτηση είναι ανοιχτή κάθε φορά: όταν ανοίγει μία, κλείνει η προηγούμενη.
// (Το name="faq" το κάνει μόνος του ο browser· το onToggle καλύπτει τους παλιότερους browsers.)
function closeOthers(e) {
  const opened = e.currentTarget
  if (!opened.open) return
  opened.parentElement.querySelectorAll('details[open]').forEach((d) => {
    if (d !== opened) d.open = false
  })
}

export default function Faq() {
  const { t, lang } = useLang()

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <SectionTitle>{t('faq.title')}</SectionTitle>
      <div className="divide-y divide-harbor/15 rounded-md bg-paper shadow-sm ring-1 ring-harbor/10">
        {faq[lang].map((item, i) => (
          <details
            key={item.q}
            name="faq"
            className="group px-5 md:px-6"
            open={i === 0}
            onToggle={closeOthers}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
              <h3>{item.q}</h3>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl leading-none text-brass transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>
            <div className="pb-5 text-harbor/80">
              <p className="max-w-prose">{item.a}</p>
              {item.hours && <Hours className="mt-3" timeClassName="font-medium text-harbor" />}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
