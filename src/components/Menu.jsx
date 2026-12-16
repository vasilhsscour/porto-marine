import { useMemo, useRef, useState } from 'react'
import menu from '../data/menu.json'
import { useLang } from '../i18n/useLang'

export default function Menu() {
  const { t, pick, lang } = useLang()
  const cats = menu.categories
  const [active, setActive] = useState(cats[0].id)
  const tabRefs = useRef({})
  const current = cats.find((c) => c.id === active)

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
    setActive(id)
    tabRefs.current[id]?.focus()
  }

  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2 className="mb-8 font-head text-3xl font-bold md:text-4xl">{t('menu.title')}</h2>

      <div
        role="tablist"
        aria-label={t('menu.tabs')}
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none]"
      >
        {cats.map((c) => (
          <button
            key={c.id}
            ref={(el) => (tabRefs.current[c.id] = el)}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={c.id === active}
            aria-controls="menu-panel"
            tabIndex={c.id === active ? 0 : -1}
            onClick={() => setActive(c.id)}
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

      <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${current.id}`} className="mt-8">
        {current.note && <p className="mb-6 text-sm text-harbor/70 italic">{pick(current.note)}</p>}

        <ul className="grid gap-x-14 gap-y-6 md:grid-cols-2">
          {current.items.map((item) => (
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
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-10 border-t border-harbor/15 pt-4 text-sm text-harbor/70">
        {pick(menu.cover.label)}: {formatPrice(menu.cover.price)}
      </p>
    </section>
  )
}