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
      className="flex rounded-full border border-white/40 p-0.5 text-xs font-bold"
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
          className={`rounded-full px-3 py-2 transition-colors ${
            lang === l.code ? 'bg-sand text-harbor' : 'hover:text-sand'
          }`}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}