import { useMemo } from 'react'
import highlights from '../data/highlights'
import menu from '../data/menu.json'
import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

// Ενότητα «Μενού» της αρχικής: λίγα πιάτα που ξεχωρίζουν και κουμπί για όλο το μενού (/menu/)
export default function MenuHighlights() {
  const { t, pick, lang } = useLang()
  const menuHref = `${lang === 'en' ? '/en/' : '/'}menu/`

  const euro = useMemo(
    () => new Intl.NumberFormat(lang === 'el' ? 'el-GR' : 'en-IE', { style: 'currency', currency: 'EUR' }),
    [lang],
  )

  const cards = highlights.map((h) => {
    const cat = menu.categories.find((c) => c.id === h.cat)
    const item = h.item && cat.items.find((i) => i.name.el === h.item)
    const prices = (item ? [item] : cat.items).flatMap((i) => [].concat(i.price ?? []))
    const min = Math.min(...prices)
    const max = Math.max(...prices)
    const range = min === max ? euro.format(min) : t('highlights.from', { price: euro.format(min) })
    return {
      key: h.item ?? h.cat,
      eyebrow: item ? pick(cat.name) : null,
      title: pick(item ? item.name : cat.name),
      text: h.text ? pick(h.text) : item?.desc ? pick(item.desc) : null,
      price: h.perKilo ? `${range} ${t('highlights.perKilo')}` : range,
      href: `${menuHref}#${cat.id}`,
    }
  })

  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionTitle className="mb-4">{t('menu.title')}</SectionTitle>
      <p className="mb-10 max-w-prose text-harbor/80">{t('highlights.intro')}</p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.key}>
            <a
              href={c.href}
              className="group flex h-full flex-col rounded-md border-t-4 border-brass bg-paper p-6 shadow-md ring-1 ring-harbor/10 transition-shadow hover:shadow-lg"
            >
              {c.eyebrow && (
                <span className="mb-2 text-xs font-bold tracking-wider text-brass-deep uppercase">{c.eyebrow}</span>
              )}
              <h3 className="mb-2 font-head text-xl font-bold">{c.title}</h3>
              {c.text && <p className="mb-4 text-sm text-harbor/75">{c.text}</p>}
              <span className="mt-auto pt-2 font-bold">{c.price}</span>
              <span className="mt-3 text-sm font-medium text-harbor/70 underline-offset-4 group-hover:underline">
                {t('highlights.see')} →
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <a
          href={menuHref}
          className="inline-block rounded-full bg-brass-deep px-8 py-3.5 font-bold text-white transition-colors hover:bg-[#6e521a]"
        >
          {t('highlights.all')}
        </a>
      </div>
    </section>
  )
}
