import { useEffect, useRef } from 'react'
import { useLang } from '../i18n/useLang'

// Βίντεο κάτω από τη γκαλερί: φορτώνει μόνο όταν ο επισκέπτης φτάσει εκεί,
// παίζει χωρίς ήχο σε επανάληψη και σταματά όταν βγει από την οθόνη.
// Με «λιγότερη κίνηση» στις ρυθμίσεις της συσκευής δεν ξεκινά μόνο του.
const SRC = '/videos/porto-marine-kitchen-to-table.mp4'
const POSTER = '/videos/porto-marine-kitchen-to-table-poster.webp'

export default function GalleryVideo() {
  const { t } = useLang()
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v || !('IntersectionObserver' in window)) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          // Το αρχείο ορίζεται εδώ (όχι στο JSX), ώστε να υπάρχει πριν από το play()
          if (!v.getAttribute('src')) v.src = SRC
          if (!still) v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div className="mt-12 grid items-center gap-8 md:mt-16 md:grid-cols-2">
      <div>
        <h3 className="mb-3 font-head text-2xl text-harbor md:text-3xl">{t('gallery.videoTitle')}</h3>
        <p className="max-w-prose">{t('gallery.videoText')}</p>
      </div>
      <video
        ref={ref}
        poster={POSTER}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={t('gallery.videoLabel')}
        width="540"
        height="960"
        className="mx-auto aspect-9/16 w-full max-w-xs rounded-2xl bg-harbor/10 object-cover shadow-xl"
      />
    </div>
  )
}
