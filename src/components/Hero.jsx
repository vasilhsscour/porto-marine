import { useCallback, useEffect, useRef, useState } from 'react'
import slides from '../data/slides'
import info from '../data/info'
import { useLang } from '../i18n/useLang'
import OpenStatus from './OpenStatus'

export default function Hero() {
  const { t, pick, lang } = useLang()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // Αν έχει αλλάξει έστω μία φορά η φωτογραφία (για να φορτώνεται και η προηγούμενη, που σβήνει σιγά σιγά)
  const [moved, setMoved] = useState(false)
  const touchX = useRef(null)
  const count = slides.length

  const go = useCallback(
    (i) => {
      setIndex((i + count) % count)
      setMoved(true)
    },
    [count],
  )

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count)
      setMoved(true)
    }, 6000)
    return () => clearInterval(id)
  }, [paused, count])

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  const arrow =
    'absolute top-1/2 z-20 hidden size-11 -translate-y-1/2 rounded-full border border-white/60 bg-harbor/35 text-2xl leading-none text-white hover:bg-harbor/70 md:block'

  return (
    <section
      id="top"
      className="relative grid min-h-svh items-end overflow-hidden bg-harbor text-white"
      aria-roledescription={t('hero.roleDescription')}
      aria-label={t('hero.label')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {slides.map((s, i) => (
        <figure
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 m-0 transition-opacity duration-1000 motion-reduce:transition-none ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Φορτώνονται μόνο η τρέχουσα, η επόμενη και (μετά την πρώτη αλλαγή) η προηγούμενη φωτογραφία,
              όχι και οι 5 μαζί: η σελίδα ανοίγει πιο γρήγορα */}
          {(i === index || i === (index + 1) % count || (moved && i === (index - 1 + count) % count)) && (
            <img
              src={s.src}
              srcSet={`${s.srcSmall} 960w, ${s.src} 1920w`}
              sizes="100vw"
              alt={pick(s.alt)}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="size-full object-cover"
            />
          )}
        </figure>
      ))}

      <div className="absolute inset-0 bg-linear-to-t from-harbor/90 via-harbor/30 to-harbor/40" />
      {/* Σκουραίνει την αριστερή πλευρά, για να διαβάζεται το κείμενο και στις φωτεινές φωτογραφίες */}
      <div className="absolute inset-0 bg-linear-to-r from-harbor/60 via-harbor/15 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-40 [text-shadow:0_1px_12px_rgb(11_43_61/0.6)] md:pb-44">
        <h1 className="mb-2 font-head text-[clamp(2.8rem,9vw,5.5rem)] leading-none font-bold">
          {info.name}
          <span className="mt-3 block max-w-[36ch] font-body text-base leading-snug font-medium md:text-xl">
            {t('hero.tagline')}
          </span>
        </h1>
        <p className="mb-4 max-w-[32ch] text-lg md:text-xl">{pick(slides[index].caption)}</p>
        <div className="mb-5">
          <OpenStatus className="bg-harbor/60 text-white backdrop-blur-sm" />
        </div>
        <a
          href={`${lang === 'en' ? '/en/' : '/'}menu/`}
          className="inline-block rounded-full bg-brass-deep px-6 py-3 font-bold text-white transition-colors hover:bg-[#6e521a]"
        >
          {t('hero.cta')}
        </a>
      </div>

      <button className={`${arrow} left-5`} onClick={() => go(index - 1)} aria-label={t('hero.prev')}>
        ‹
      </button>
      <button className={`${arrow} right-5`} onClick={() => go(index + 1)} aria-label={t('hero.next')}>
        ›
      </button>

      <div className="absolute inset-x-0 bottom-14 z-20 flex justify-center gap-1">
        {slides.map((_, i) => (
          <button
            key={i}
            className="relative size-7"
            onClick={() => go(i)}
            aria-label={t('hero.goto', { n: i + 1, total: count })}
            aria-current={i === index}
          >
            <span
              className={`absolute inset-2.5 rounded-full ${i === index ? 'bg-sand' : 'bg-white/50'}`}
            />
          </button>
        ))}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-1px] z-10 block h-10 w-full text-foam"
        fill="currentColor"
      >
        <path d="M0 20C240 40 480 0 720 20s480 20 720 0V40H0Z" />
      </svg>
    </section>
  )
}