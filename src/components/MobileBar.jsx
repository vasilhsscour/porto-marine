import info from '../data/info'
import { useLang } from '../i18n/useLang'

// Μόνιμη μπάρα στο κάτω μέρος, μόνο στο κινητό: κλήση και οδηγίες με ένα πάτημα
const btn =
  'flex flex-1 items-center justify-center gap-2 rounded-full py-3 font-bold transition-colors'

export default function MobileBar() {
  const { t } = useLang()
  const phone = info.phones[0]

  return (
    <>
      {/* Κενό στο τέλος της σελίδας, για να μην κρύβει η μπάρα το footer */}
      <div aria-hidden="true" className="h-20 bg-harbor md:hidden" />
      <nav aria-label={t('mobile.label')} className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-white/10 bg-harbor/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        {phone && (
          <a href={`tel:${phone.replace(/\s/g, '')}`} className={`${btn} bg-brass-deep text-white hover:bg-[#6e521a]`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {t('mobile.call')}
          </a>
        )}
        <a
          href={info.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} border border-white/50 text-white hover:bg-white hover:text-harbor`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {t('mobile.directions')}
        </a>
      </nav>
    </>
  )
}
