import { useEffect, useState } from 'react'
import photos from '../data/gallery'
import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

export default function Gallery() {
  const { t, pick } = useLang()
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
    <section id="gallery" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle>{t('gallery.title')}</SectionTitle>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setActive(i)}
              aria-label={t('gallery.zoom', { alt: pick(p.alt) })}
              className={`overflow-hidden rounded-xl bg-harbor/10 shadow-md ${
                i === 0 ? 'col-span-2 aspect-3/2 md:row-span-2 md:aspect-auto' : 'aspect-square'
              }`}
            >
              <img
                src={i === 0 ? p.src : p.thumb}
                // Μικρότερη έκδοση (small, 480px) για κινητά, αν υπάρχει: λιγότερα δεδομένα, ίδια ποιότητα στην οθόνη
                srcSet={[p.small && `${p.small} 480w`, `${p.thumb} 900w`, i === 0 && `${p.src} 1600w`].filter(Boolean).join(', ')}
                sizes={i === 0 ? '(min-width: 768px) 740px, 100vw' : '(min-width: 768px) 360px, 50vw'}
                alt={pick(p.alt)}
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
          aria-label={t('gallery.dialog')}
          className="fixed inset-0 z-60 grid place-items-center bg-harbor/95 p-4"
          onClick={() => setActive(null)}
        >
          <img
            src={photos[active].src}
            alt={pick(photos[active].alt)}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85svh] max-w-full rounded-lg object-contain"
          />
          <button
            className={`${ctrl} top-4 right-4`}
            onClick={() => setActive(null)}
            aria-label={t('gallery.close')}
          >
            ×
          </button>
          <button
            className={`${ctrl} top-1/2 left-3 -translate-y-1/2`}
            onClick={(e) => {
              e.stopPropagation()
              setActive((active - 1 + count) % count)
            }}
            aria-label={t('hero.prev')}
          >
            ‹
          </button>
          <button
            className={`${ctrl} top-1/2 right-3 -translate-y-1/2`}
            onClick={(e) => {
              e.stopPropagation()
              setActive((active + 1) % count)
            }}
            aria-label={t('hero.next')}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}