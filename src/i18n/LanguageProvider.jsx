import { useMemo } from 'react'
import translations from './translations'
import { LanguageContext } from './LanguageContext'

// Κάθε γλώσσα έχει δικό της URL: / (ελληνικά) και /en/ (αγγλικά).
// Το <html lang> μπαίνει στατικά σε κάθε σελίδα, και από εκεί διαβάζουμε τη γλώσσα.
const detect = () => (document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'el')

function setLang(code) {
  const base = code === 'en' ? '/en/' : '/'
  window.location.assign(base + window.location.hash)
}

export default function LanguageProvider({ children }) {
  const value = useMemo(() => {
    const lang = detect()
    const dict = translations[lang]
    // t('κλειδί', { παράμετρος: τιμή })
    const t = (key, params = {}) =>
      (dict[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => params[k] ?? `{${k}}`)
    // pick({ el: '...', en: '...' }) δίνει το κείμενο της τρέχουσας γλώσσας
    const pick = (v) => (v && typeof v === 'object' ? v[lang] : v)
    return { lang, setLang, t, pick }
  }, [])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}