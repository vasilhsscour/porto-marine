import { useLang } from '../i18n/useLang'

const langs = [
  { code: 'el', label: 'EL', name: 'Ελληνικά' },
  { code: 'en', label: 'EN', name: 'English' },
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
        <button
          key={l.code}
          lang={l.code}
          title={l.name}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-3 py-2 transition-colors ${
            lang === l.code ? 'bg-sand text-harbor' : 'hover:text-sand'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}