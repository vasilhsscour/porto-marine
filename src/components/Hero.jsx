import { useCallback, useEffect, useRef, useState } from 'react'
import slides from '../data/slides'

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const count = slides.length

  const go = useCallback((i) => setIndex((i + count) % count), [count])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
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
      aria-roledescription="καρουζέλ"
      aria-label="Φωτογραφίες του Porto Marine"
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
          <img
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className="size-full object-cover"
          />
        </figure>
      ))}

      <div className="absolute inset-0 bg-linear-to-t from-harbor/85 via-harbor/15 to-harbor/35" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24">
        <h1 className="mb-2 font-head text-[clamp(2.8rem,9vw,5.5rem)] leading-none font-bold">
          Porto Marine
        </h1>
        <p className="mb-6 max-w-[32ch] text-lg md:text-xl">{slides[index].caption}</p>
        <a
          href="#menu"
          className="inline-block rounded-full bg-brass px-6 py-3 font-bold text-white transition-colors hover:bg-[#9d7a2e]"
        >
          Δες το μενού
        </a>
      </div>

      <button className={`${arrow} left-5`} onClick={() => go(index - 1)} aria-label="Προηγούμενη φωτογραφία">
        ‹
      </button>
      <button className={`${arrow} right-5`} onClick={() => go(index + 1)} aria-label="Επόμενη φωτογραφία">
        ›
      </button>

      <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-1">
        {slides.map((_, i) => (
          <button
            key={i}
            className="relative size-7"
            onClick={() => go(i)}
            aria-label={`Φωτογραφία ${i + 1} από ${count}`}
            aria-current={i === index}
          >
            <span
              className={`absolute inset-2.5 rounded-full ${i === index ? 'bg-sand' : 'bg-white/50'}`}
            />
          </button>
        ))}
      </div>
    </section>
  )
}