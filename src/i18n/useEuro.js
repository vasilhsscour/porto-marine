import { useMemo } from 'react'
import { useLang } from './useLang'

// Μορφή τιμής ανά γλώσσα, π.χ. 9,50 € ή €9.50
export function useEuro() {
  const { lang } = useLang()
  return useMemo(() => {
    const f = new Intl.NumberFormat(lang === 'el' ? 'el-GR' : 'en-IE', { style: 'currency', currency: 'EUR' })
    return (n) => f.format(n)
  }, [lang])
}
