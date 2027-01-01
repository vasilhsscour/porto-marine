import day, { dishes } from '../data/day'
import highlights from '../data/highlights'
import info from '../data/info'
import menu from '../data/menu.json'
import { useEuro } from '../i18n/useEuro'
import { useLang } from '../i18n/useLang'
import Photo from './Photo'
import SectionTitle from './SectionTitle'

const allItems = menu.categories.flatMap((c) => c.items)
const fish = menu.categories.find((c) => c.id === 'psaria')

function Morning() {
  const { t } = useLang()
  return (
    <section id="day" className="bg-mist py-14 md:py-24">
      <div className="wrap grid gap-8 md:grid-cols-2 md:items-end md:gap-14">
        <Photo photo={day.path} className="aspect-4/5 w-full object-cover" />
        <div>
          <SectionTitle className="mb-4">{t('day.morningTitle')}</SectionTitle>
          <p className="mb-8 max-w-[42ch]">{t('day.morningText', { time: info.hours.open })}</p>
          <Photo photo={day.freddo} className="aspect-square w-3/5 object-cover object-[50%_78%]" />
        </div>
      </div>
    </section>
  )
}

function Noon() {
  const { t, pick, lang } = useLang()
  const euro = useEuro()
  const menuHref = `${lang === 'en' ? '/en/' : '/'}menu/`

  const shown = dishes
    .map((d) => ({ ...d, dish: allItems.find((i) => i.name.el === d.item) }))
    .filter((d) => d.dish)

  const cats = highlights.map((h) => {
    const cat = menu.categories.find((c) => c.id === h.cat)
    const min = Math.min(...cat.items.flatMap((i) => [].concat(i.price ?? [])))
    const from = t('highlights.from', { price: euro(min) })
    return { ...h, name: cat.name, price: h.perKilo ? `${from} ${t('highlights.perKilo')}` : from }
  })

  return (
    <section id="menu" className="pt-14 md:pt-24">
      <div className="wrap mb-10 grid gap-4 md:grid-cols-2 md:items-end md:gap-14">
        <SectionTitle className="">{t('day.noonTitle')}</SectionTitle>
        <p className="max-w-[46ch]">{t('day.noonText')}</p>
      </div>

      <div className="grid lg:grid-cols-[7fr_5fr]">
        <Photo photo={day.fish} className="h-[clamp(18rem,46vw,37.5rem)] w-full object-cover lg:h-full" />
        <div className="bg-harbor px-5 py-10 text-white md:px-10 lg:px-14 lg:py-14">
          <h3 className="mb-3 text-xl font-bold">{t('day.fishTitle')}</h3>
          <dl>
            {fish.items.map((i) => (
              <div key={i.name.el} className="flex justify-between gap-5 border-t border-white/25 py-3">
                <dt>
                  {pick(i.name)}
                  {i.desc && <span className="block text-base text-white/80">{pick(i.desc)}</span>}
                </dt>
                <dd className="font-bold whitespace-nowrap">{euro(i.price)}</dd>
              </div>
            ))}
          </dl>
          <a href={menuHref} className="btn btn-lemon mt-7">
            {t('highlights.all')}
          </a>
        </div>
      </div>

      <div className="wrap py-10 md:py-14">
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ dish, ...photo }) => (
            <figure key={photo.item}>
              <Photo
                photo={photo}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="pt-3">
                <strong className="block text-xl">
                  {pick(dish.name)}, {euro(dish.price)}
                </strong>
                {dish.desc && <span className="block">{pick(dish.desc)}</span>}
                {dish.frozen && <span className="block text-base text-slate">({pick(dish.frozen)})</span>}
              </figcaption>
            </figure>
          ))}
          <div className="self-center">
            <h3 className="display mb-3 text-[2.75rem] leading-none text-harbor">{t('day.startersTitle')}</h3>
            <p>{t('day.startersText')}</p>
          </div>
        </div>

        {/* Οι κατηγορίες του μενού (src/data/highlights.js), με την τιμή «από» του menu.json */}
        <ul className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {cats.map((c) => (
            <li key={c.cat} className="border-t-2 border-harbor pt-4">
              <h3 className="display text-4xl text-harbor">
                <a href={`${menuHref}#${c.cat}`} className="underline-offset-4 hover:underline">
                  {pick(c.name)}
                </a>
              </h3>
              <p className="my-2 text-base text-slate">{pick(c.text)}</p>
              <p className="font-bold">{c.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Evening() {
  const { t } = useLang()
  return (
    <section className="bg-night text-white">
      <Photo photo={day.sunset} className="h-[clamp(22rem,54vw,47.5rem)] w-full object-cover object-[50%_60%]" />
      <div className="wrap grid gap-4 py-10 md:grid-cols-2 md:items-end md:gap-14 md:pt-10 md:pb-20">
        <SectionTitle className="" color="text-white">{t('day.eveningTitle')}</SectionTitle>
        <p className="max-w-[46ch] text-white/85">{t('day.eveningText', { time: info.hours.close })}</p>
      </div>
    </section>
  )
}

// «Η μέρα μας»: πρωί, μεσημέρι (με τα πιάτα και τις κατηγορίες του μενού), βράδυ
export default function Day() {
  return (
    <>
      <Morning />
      <Noon />
      <Evening />
    </>
  )
}
