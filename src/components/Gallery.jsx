import { useEffect, useState } from 'react'
import photos from '../data/gallery'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const count = photos.length

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % count)
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + count) % count)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, count])

  const ctrl =
    'absolute z-10 size-11 rounded-full border border-white/50 bg-harbor/60 text-2xl leading-none text-white hover:bg-harbor'

  return (
    <section id="gallery" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="mb-10 font-head text-3xl font-bold md:text-4xl">Τα πιάτα και ο χώρος μας</h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setActive(i)}
              aria-label={`Μεγέθυνση: ${p.alt}`}
              className={`overflow-hidden rounded-xl bg-harbor/10 ${
                i === 0 ? 'aspect-square md:col-span-2 md:row-span-2 md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 hover:scale-105 motion-reduce:transition-none"
              />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Προβολή φωτογραφίας"
          className="fixed inset-0 z-60 grid place-items-center bg-harbor/95 p-4"
          onClick={() => setActive(null)}
        >
          <img
            src={photos[active].src}
            alt={photos[active].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85svh] max-w-full rounded-lg object-contain"
          />
          <button
            className={`${ctrl} top-4 right-4`}
            onClick={() => setActive(null)}
            aria-label="Κλείσιμο"
          >
            ×
          </button>
          <button
            className={`${ctrl} top-1/2 left-3 -translate-y-1/2`}
            onClick={(e) => { e.stopPropagation(); setActive((active - 1 + count) % count) }}
            aria-label="Προηγούμενη φωτογραφία"
          >
            ‹
          </button>
          <button
            className={`${ctrl} top-1/2 right-3 -translate-y-1/2`}
            onClick={(e) => { e.stopPropagation(); setActive((active + 1) % count) }}
            aria-label="Επόμενη φωτογραφία"
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}