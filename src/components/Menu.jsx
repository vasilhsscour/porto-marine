import info from '../data/info'
import menu from '../data/menu.json'
import { useEuro } from '../i18n/useEuro'
import { useLang } from '../i18n/useLang'

// Σειρά εμφάνισης: πρώτα τα ψάρια και τα θαλασσινά. Όποια κατηγορία δεν είναι εδώ μπαίνει στο τέλος.
const order = ['psaria', 'thalassina', 'orektika', 'salades', 'pasta', 'kreatika', 'paidiko']
const rank = (c) => (order.includes(c.id) ? order.indexOf(c.id) : order.length)
const cats = [...menu.categories].sort((a, b) => rank(a) - rank(b))

const photo = '/images/porto-marine-shrimp-spaghetti'

// Ολόκληρο το μενού (σελίδα /menu/). Κάθε κατηγορία έχει δική της διεύθυνση, π.χ. /menu/#thalassina
export default function Menu() {
  const { t, pick } = useLang()
  const euro = useEuro()
  const price = (p) => (p == null ? '—' : [].concat(p).map(euro).join(' / '))

  return (
    <div id="menu">
      <div className="relative bg-harbor text-white">
        <div className="px-5 py-10 md:w-1/2 md:px-10 lg:px-14 lg:py-16">
          <h1 className="display mb-4 text-[clamp(3.75rem,7vw,6rem)] leading-[0.88]">{t('menu.title')}</h1>
          <p className="max-w-[44ch] text-white/85">{t('menuPage.intro')}</p>
        </div>
        <img
          src={`${photo}.webp`}
          srcSet={`${photo}-480.webp 480w, ${photo}-thumb.webp 900w, ${photo}.webp 1080w`}
          sizes="(min-width: 768px) 50vw, 100vw"
          alt=""
          className="h-60 w-full object-cover md:absolute md:inset-y-0 md:right-0 md:h-full md:w-1/2"
        />
      </div>

      {/* Οι κατηγορίες μένουν κολλημένες κάτω από το navbar όσο διαβάζετε το μενού */}
      <nav aria-label={t('menu.tabs')} className="sticky top-16 z-30 overflow-x-auto bg-mist [scrollbar-width:none]">
        <ul className="flex w-max gap-2 px-5 py-3 md:px-10 lg:px-14">
          {cats.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="block rounded-md bg-white px-4 py-2 font-semibold whitespace-nowrap text-harbor transition-colors hover:bg-harbor hover:text-white"
              >
                {pick(c.name)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap pt-4 pb-16 md:pb-20">
        {cats.map((c) => (
          <section key={c.id} id={c.id} className="grid scroll-mt-16 gap-x-12 gap-y-4 pt-12 lg:grid-cols-[1fr_3fr]">
            <div>
              <h2 className="display text-5xl text-harbor md:text-6xl">{pick(c.name)}</h2>
              {c.note && <p className="mt-3 max-w-[28ch] text-base text-slate">{pick(c.note)}</p>}
            </div>
            <ul className="gap-x-12 md:columns-2">
              {c.items.map((item) => (
                <li key={item.name.el} className="flex break-inside-avoid justify-between gap-5 border-b border-line py-3">
                  <div>
                    <h3>{pick(item.name)}</h3>
                    {item.size && <p className="text-base text-slate">{pick(item.size)}</p>}
                    {item.desc && <p className="text-base text-slate">{pick(item.desc)}</p>}
                    {item.frozen && <p className="text-base text-slate">({pick(item.frozen)})</p>}
                  </div>
                  <span className="font-bold whitespace-nowrap">{price(item.price)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-14 bg-lemon p-6 md:p-8">
          <h2 className="mb-1 text-xl font-bold">{t('menu.allergyTitle')}</h2>
          <p className="max-w-[80ch]">{t('menu.allergy')}</p>
        </div>
        <div className="mt-4 bg-mist p-6 md:p-8">
          <h2 className="mb-1 text-xl font-bold">{t('menu.localTitle')}</h2>
          <p className="max-w-[80ch]">{t('menu.local')}</p>
        </div>

        {/* Υποχρεωτικές σημειώσεις, όπως στον τυπωμένο κατάλογο */}
        <div className="mt-8 space-y-1 text-base text-slate">
          <p>{t('menu.legal1')}</p>
          <p>{t('menu.legal2')}</p>
          <p>{t('menu.legal3')}</p>
          <p>
            {t('menu.legalResponsible')}: {pick(info.legal.name)}, {info.phones.join(', ')}
          </p>
        </div>
      </div>
    </div>
  )
}
