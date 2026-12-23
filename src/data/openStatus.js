// «Ανοιχτά τώρα / Κλειστά – ανοίγουμε …»: υπολογίζεται από το εποχικό ωράριο (info.schedule),
// πάντα με ώρα Ελλάδας, όπου κι αν βρίσκεται ο επισκέπτης.
import { periods } from './schedule.js'

const TZ = 'Europe/Athens'
const DAYS = { daily: [0, 1, 2, 3, 4, 5, 6], weekends: [0, 6] } // 0 = Κυριακή
const toMin = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

// Η τρέχουσα ημερομηνία και ώρα στην Ελλάδα
function athensNow(now) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  )
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) }
}

// Η μέρα που απέχει «offset» μέρες από τη date (ΕΕΕΕ-ΜΜ-ΗΗ), με την ημέρα της εβδομάδας
function addDays(date, offset) {
  const d = new Date(`${date}T12:00:00Z`)
  d.setUTCDate(d.getUTCDate() + offset)
  return { date: d.toISOString().slice(0, 10), weekday: d.getUTCDay(), utc: d }
}

// Η περίοδος που ισχύει μια μέρα, αν το μαγαζί είναι ανοιχτό εκείνη την ημέρα της εβδομάδας
function periodOn(day) {
  return periods.find(
    (p) =>
      p.from <= day.date &&
      (!p.to || day.date <= p.to) &&
      (DAYS[p.days].includes(day.weekday) || p.extra?.includes(day.date)) &&
      !p.closed?.includes(day.date),
  )
}

// Επιστρέφει { open: true, until } ή { open: false, day: 'today'|'tomorrow'|Date, at } ή null
export function openStatus(now = new Date()) {
  const { date, minutes } = athensNow(now)
  const today = addDays(date, 0)
  const p = periodOn(today)
  if (p && minutes >= toMin(p.open) && minutes < toMin(p.close)) return { open: true, until: p.close }
  if (p && minutes < toMin(p.open)) return { open: false, day: 'today', at: p.open }
  for (let i = 1; i <= 120; i++) {
    const d = addDays(date, i)
    const next = periodOn(d)
    if (next) return { open: false, day: i === 1 ? 'tomorrow' : d.utc, at: next.open }
  }
  return null
}
