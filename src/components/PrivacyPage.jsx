import info from '../data/info'
import privacy from '../data/privacy'
import { useLang } from '../i18n/useLang'
import Footer from './Footer'
import LangSwitch from './LangSwitch'

const linkClass = 'underline underline-offset-4 hover:text-harbor'

export default function PrivacyPage() {
  const { lang, t } = useLang()
  const p = privacy[lang]
  const home = lang === 'en' ? '/en/' : '/'

  return (
    <>
      <header className="border-b border-line bg-white text-harbor">
        <div className="flex h-16 items-center justify-between px-5 md:px-10 lg:px-14">
          <a href={home} className="font-head text-[2.1rem] leading-none font-extrabold" title={t('footer.home')}>
            {info.name}
          </a>
          <LangSwitch />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <h1 className="display mb-5 text-6xl text-harbor md:text-7xl">{p.title}</h1>
        <p className="mb-8 text-base text-slate">{p.updated}</p>
        <p className="mb-10">{p.intro}</p>

        {p.sections.map((s) => (
          <section key={s.title} className="mb-10">
            <h2 className="display mb-3 text-4xl text-harbor">{s.title}</h2>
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
          className="btn btn-harbor"
        >
          ← {t('footer.home')}
        </a>
      </main>

      <Footer />
    </>
  )
}
