import { upcomingPeriods } from '../data/schedule'
import { useLang } from '../i18n/useLang'

// Λίστα με το εποχικό ωράριο: η τρέχουσα περίοδος και όσες ακολουθούν
export default function Hours({ className = '', timeClassName = '' }) {
  const { pick } = useLang()

  return (
    <ul className={`space-y-2 ${className}`}>
      {upcomingPeriods().map((p) => (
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
