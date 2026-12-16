import { useCallback, useEffect, useMemo, useState } from 'react'
import translations from './translations'
import { LanguageContext } from './LanguageContext'

const STORAGE_KEY = 'pm-lang'

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'el' || saved === 'en') return saved
  } catch {
    /* το localStorage μπορεί να μην είναι διαθέσιμο */
  }
  return navigator.language?.toLowerCase().startsWith('el') ? 'el' : 'en'
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = translations[lang]['meta.title']
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', translations[lang]['meta.description'])
  }, [lang])

  const setLang = useCallback((l) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* αγνόηση */
    }
  }, [])

  const value = useMemo(() => {
    const dict = translations[lang]
    // t('κλειδί', { παράμετρος: τιμή })
    const t = (key, params = {}) =>
      (dict[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => params[k] ?? `{${k}}`)
    // pick({ el: '...', en: '...' }) δίνει το κείμενο της τρέχουσας γλώσσας
    const pick = (v) => (v && typeof v === 'object' ? v[lang] : v)
    return { lang, setLang, t, pick }
  }, [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}