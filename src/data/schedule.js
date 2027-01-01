// Βοηθητικά για το εποχικό ωράριο (info.schedule). Χρησιμοποιούνται στη σελίδα και στο SEO.
import info from './info.js'

export const today = () => {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Κάθε περίοδος με τις ώρες της (δικές της ή τις γενικές info.hours)
export const periods = info.schedule.map((p) => ({
  ...p,
  open: p.open ?? info.hours.open,
  close: p.close ?? info.hours.close,
}))

// Ποιες μέρες ανοίγουμε για κάθε τιμή του days (0 = Κυριακή)
export const DAYS = { daily: [1, 2, 3, 4, 5, 6, 0], weekends: [6, 0] }

// Η περίοδος που ισχύει μια μέρα ({ date, weekday }), αν το μαγαζί είναι ανοιχτό εκείνη την ημέρα
export const periodOn = ({ date, weekday }) =>
  periods.find(
    (p) =>
      p.from <= date &&
      (!p.to || date <= p.to) &&
      (DAYS[p.days].includes(weekday) || p.extra?.includes(date)) &&
      !p.closed?.includes(date),
  )

// Η τρέχουσα περίοδος και όσες έρχονται (όσες έχουν λήξει κρύβονται)
export const upcomingPeriods = (date = today()) => periods.filter((p) => !p.to || p.to >= date)
