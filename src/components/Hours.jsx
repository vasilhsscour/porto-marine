import { useSyncExternalStore } from 'react'
import { today, upcomingPeriods } from '../data/schedule'
import { useLang } from '../i18n/useLang'

// Η σελίδα φτιάχνεται έτοιμη στο build (prerender) με την ημερομηνία του build.
// Ο browser ξεκινά από την ίδια ημερομηνία και μετά περνά στη σημερινή,
// ώστε να κρύβονται οι περίοδοι που έληξαν μετά το τελευταίο build.
const buildDate = import.meta.env.VITE_BUILD_DATE
const noSubscribe = () => () => {}

// Λίστα με το εποχικό ωράριο: η τρέχουσα περίοδος και όσες ακολουθούν
export default function Hours({ className = '', timeClassName = '', limit }) {
  const { pick } = useLang()
  const date = useSyncExternalStore(noSubscribe, today, () => buildDate ?? today())

  return (
    <ul className={`space-y-2 ${className}`}>
      {upcomingPeriods(date).slice(0, limit).map((p) => (
        <li key={p.from}>
          <span className="block">{pick(p.label)}</span>
          <span className={`block ${timeClassName}`}>
            {p.open} – {p.close}
          </span>
        </li>
      ))}
    </ul>
  )
}
