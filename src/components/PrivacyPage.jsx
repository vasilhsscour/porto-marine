import info from '../data/info'
import privacy from '../data/privacy'
import { useLang } from '../i18n/useLang'
import Footer from './Footer'
import LangSwitch from './LangSwitch'

const linkClass = 'underline underline-offset-4 hover:text-brass-deep'

export default function PrivacyPage() {
  const { lang, t } = useLang()
  const p = privacy[lang]
  const home = lang === 'en' ? '/en/' : '/'

  return (
    <>
      <header className="bg-harbor text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href={home} className="font-head text-xl font-bold" title={t('footer.home')}>
            {info.name}
          </a>
          <LangSwitch />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <h1 className="font-head text-3xl font-bold md:text-4xl">{p.title}</h1>
        <span aria-hidden="true" className="mt-4 mb-4 block h-0.5 w-14 bg-brass" />
        <p className="mb-8 text-sm text-harbor/70">{p.updated}</p>
        <p className="mb-10">{p.intro}</p>

        {p.sections.map((s) => (
          <section key={s.title} className="mb-10">
            <h2 className="mb-3 font-head text-xl font-bold md:text-2xl">{s.title}</h2>
            {s.lines && (
              <address className="space-y-1 not-italic">
                {s.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </address>
            )}
            {s.text?.map((txt) => (
              <p key={txt} className="mb-3 max-w-prose">
                {txt}
              </p>
            ))}
            {s.links && (
              <ul className="space-y-1">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <a
          href={home}
          className="inline-block rounded-full bg-brass-deep px-6 py-3 font-bold text-white transition-colors hover:bg-[#6e521a]"
        >
          ← {t('footer.home')}
        </a>
      </main>

      <Footer />
    </>
  )
}
