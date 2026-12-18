// Prerender: στο build, κάθε σελίδα αποδίδεται σε έτοιμο HTML (scripts/prerender.js),
// ώστε το περιεχόμενο να το διαβάζουν η Google και τα AI bots χωρίς JavaScript.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import PrivacyPage from './components/PrivacyPage.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import MenuPage from './components/MenuPage.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'

export function render(lang, page) {
  const Page = { menu: MenuPage, privacy: PrivacyPage, notfound: NotFoundPage }[page] ?? App
  return renderToString(
    <StrictMode>
      <LanguageProvider lang={lang}>
        <Page />
      </LanguageProvider>
    </StrictMode>,
  )
}
