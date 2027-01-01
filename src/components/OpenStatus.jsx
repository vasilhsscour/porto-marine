import { useSyncExternalStore } from 'react'
import { openStatus } from '../data/openStatus'
import { useLang } from '../i18n/useLang'

// Ανανέωση κάθε λεπτό. Στο prerender (build) δεν εμφανίζεται τίποτα, γιατί εξαρτάται από την ώρα.
const subscribe = (cb) => {
  const id = setInterval(cb, 60_000)
  return () => clearInterval(id)
}
const snapshot = () => JSON.stringify(openStatus())
const serverSnapshot = () => null

export default function OpenStatus({ className = '' }) {
  const { t, lang } = useLang()
  const raw = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  const s = raw && JSON.parse(raw)
  // Πριν υπολογιστεί η ώρα, κρατάμε τον χώρο της ένδειξης κενό, για να μη «πηδάει» η σελίδα όταν εμφανιστεί
  if (!s) return <p aria-hidden="true" className={`h-8 ${className} invisible`} />

  let text
  if (s.open) text = t('status.open', { time: s.until })
  else if (s.day === 'today') text = t('status.opensToday', { time: s.at })
  else if (s.day === 'tomorrow') text = t('status.opensTomorrow', { time: s.at })
  else {
    const day = new Intl.DateTimeFormat(lang === 'el' ? 'el-GR' : 'en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(s.day))
    text = t('status.opensOn', { day, time: s.at })
  }

  return (
    <p className={`inline-flex items-center gap-2 rounded-md px-3 py-1 text-base font-semibold ${className}`}>
      <span
        aria-hidden="true"
        className={`size-2.5 rounded-full ${s.open ? 'bg-emerald-400' : 'bg-amber-400'}`}
      />
      {text}
    </p>
  )
}
