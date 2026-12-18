import { useEffect, useState } from 'react'
import LanguageProvider from '../i18n/LanguageProvider.jsx'
import { seo } from '../seo.js'
import NotFoundPage from './NotFoundPage.jsx'

// Η σελίδα 404 με τη γλώσσα της: ξεκινά από τη γλώσσα του browser (initial)
// και αλλάζει με το κουμπί πάνω δεξιά, χωρίς να φύγει από τη σελίδα.
export default function NotFound({ initial }) {
  const [lang, setLang] = useState(initial)

  // Γλώσσα και τίτλος της καρτέλας ακολουθούν την επιλεγμένη γλώσσα
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = seo[lang].notFoundTitle
  }, [lang])

  return (
    <LanguageProvider lang={lang}>
      <NotFoundPage onSwitchLang={() => setLang((l) => (l === 'el' ? 'en' : 'el'))} />
    </LanguageProvider>
  )
}
