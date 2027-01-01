import { useLang } from '../i18n/useLang'

const langs = [
  { code: 'el', label: 'EL', name: 'Ελληνικά', href: '/' },
  { code: 'en', label: 'EN', name: 'English', href: '/en/' },
]

export default function LangSwitch() {
  const { lang, setLang, t } = useLang()

  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className="flex overflow-hidden rounded-md border border-harbor text-sm font-bold"
    >
      {langs.map((l) => (
        <a
          key={l.code}
          href={l.href}
          hrefLang={l.code}
          lang={l.code}
          title={l.name}
          aria-current={lang === l.code ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault()
            if (l.code !== lang) setLang(l.code)
          }}
          className={`px-3 py-2 transition-colors ${
            lang === l.code ? 'bg-harbor text-white' : 'text-harbor hover:bg-mist'
          }`}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}
