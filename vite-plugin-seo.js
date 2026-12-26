import info from './src/data/info.js'
import slides from './src/data/slides.js'
import { periods, upcomingPeriods } from './src/data/schedule.js'
import faq from './src/data/faq.js'
import menu from './src/data/menu.json' with { type: 'json' }
import { seo, ogImage, cuisine, priceRange, areaServed } from './src/seo.js'
import translations from './src/i18n/translations.js'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// page: 'home' (/ και /en/), 'menu' (/menu/ και /en/menu/) ή 'privacy' (/privacy/ και /en/privacy/)
const pages = ['home', 'menu', 'privacy']
const pathOf = (lang, page = 'home') => (lang === 'en' ? '/en/' : '/') + (page === 'home' ? '' : `${page}/`)
const schemaTime = (t) => (t === '24:00' ? '00:00' : t)
const DAYS = {
  daily: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  weekends: ['Saturday', 'Sunday'],
}

// Το εποχικό ωράριο σε μία γραμμή, π.χ. «Γιορτές (19/12 – 10/01): καθημερινά, 08:00–24:00; …»
const hoursText = (lang, date) =>
  upcomingPeriods(date)
    .map((p) => `${p.label[lang]}, ${p.open}–${p.close}`)
    .join('; ')

// Το μενού ως structured data (Menu → MenuSection → MenuItem)
function menuSchema(lang, url) {
  const offer = (price) => ({ '@type': 'Offer', price: price.toFixed(2), priceCurrency: 'EUR' })
  return {
    '@type': 'Menu',
    '@id': `${url}#menu`,
    url,
    inLanguage: lang,
    hasMenuSection: menu.categories.map((c) => ({
      '@type': 'MenuSection',
      name: c.name[lang],
      ...(c.note ? { description: c.note[lang] } : {}),
      hasMenuItem: c.items.map((i) => ({
        '@type': 'MenuItem',
        name: i.name[lang],
        ...(i.desc || i.size || i.frozen
          ? { description: [i.size?.[lang], i.desc?.[lang], i.frozen?.[lang]].filter(Boolean).join(' · ') }
          : {}),
        ...(i.price == null
          ? {}
          : { offers: Array.isArray(i.price) ? i.price.map(offer) : offer(i.price) }),
      })),
    })),
  }
}

// buildDate: η ημερομηνία του build (ΕΕΕΕ-ΜΜ-ΗΗ). Μπαίνει και ως <lastmod> στο sitemap,
// ώστε η Google να βλέπει πότε άλλαξε τελευταία φορά η σελίδα.
// Οι γραμματοσειρές που χρειάζεται η πρώτη οθόνη φορτώνουν αμέσως (preload),
// για να μην αλλάζει το κείμενο μέγεθος όταν έρθουν. Το Vite βάζει τα τελικά ονόματα αρχείων.
const fontPreloads = ['literata-greek', 'literata-latin', 'manrope-greek', 'manrope-latin'].map(
  (f) => `<link rel="preload" href="/src/assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin />`,
)

export default function seoPlugin(siteUrl, buildDate) {
  const site = siteUrl.replace(/\/+$/, '')
  const abs = (p) => site + p

  function head(lang, page) {
    const s = seo[lang]
    // Σελίδα 404: δεν μπαίνει στο Google (noindex), ούτε στο sitemap
    if (page === 'notfound') {
      return [
        `<title>${esc(s.notFoundTitle)}</title>`,
        `<meta name="robots" content="noindex" />`,
        ...fontPreloads,
        `<meta name="theme-color" content="#0b2b3d" />`,
        `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
        `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
        `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
      ]
        .map((l) => '    ' + l)
        .join('\n')
        .trimStart()
    }
    const other = lang === 'en' ? 'el' : 'en'
    const url = abs(pathOf(lang, page))
    const isHome = page === 'home'
    const title = { home: s.title, menu: s.menuTitle, privacy: s.privacyTitle }[page]
    const description = { home: s.description, menu: s.menuDescription, privacy: s.privacyDescription }[page]
    const menuUrl = abs(pathOf(lang, 'menu'))
    const first = slides[0]

    const jsonld = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      '@id': abs('/#restaurant'),
      name: info.name,
      url,
      description: s.description,
      logo: abs('/icon-512.png'),
      foundingDate: info.foundingYear,
      legalName: info.legal.name[lang],
      vatID: `EL${info.legal.vat}`,
      // Άλλες ονομασίες με τις οποίες εμφανίζεται το μαγαζί (βοηθούν να μη μπερδεύεται με ομώνυμες επιχειρήσεις)
      alternateName: ['Porto Marine Palouki', 'Porto Marine Restaurant'],
      paymentAccepted: 'Cash, Credit Card, Debit Card, Contactless, Apple Pay, Google Pay',
      amenityFeature: [
        ['Parking', 'Πάρκινγκ'],
        ['Sunbeds and umbrellas (summer)', 'Ξαπλώστρες και ομπρέλες (καλοκαίρι)'],
        ['Beach bar (summer)', 'Beach bar (καλοκαίρι)'],
        ['Outdoor seating by the sea', 'Τραπέζια έξω δίπλα στη θάλασσα'],
      ].map(([en, el]) => ({ '@type': 'LocationFeatureSpecification', name: lang === 'el' ? el : en, value: true })),
      // Κρατήσεις γίνονται τηλεφωνικά
      acceptsReservations: true,
      image: [
        abs(ogImage),
        abs('/images/porto-marine-garden-sea-view-day-gallery.webp'),
        abs('/images/porto-marine-outdoor-dining-white-chairs.webp'),
      ],
      servesCuisine: cuisine,
      priceRange,
      hasMenu: { '@id': `${menuUrl}#menu` },
      areaServed: areaServed[lang].map((name) => ({ '@type': 'Place', name })),
      hasMap: info.mapsUrl,
      geo: { '@type': 'GeoCoordinates', latitude: info.coords.lat, longitude: info.coords.lng },
      address: {
        '@type': 'PostalAddress',
        ...(info.address?.[lang] ? { streetAddress: info.address[lang] } : {}),
        addressLocality: s.locality,
        addressRegion: s.region,
        postalCode: info.postalCode,
        addressCountry: 'GR',
      },
      openingHoursSpecification: periods.flatMap((p) => [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: DAYS[p.days],
          opens: p.open,
          closes: schemaTime(p.close),
          validFrom: p.from,
          ...(p.to ? { validThrough: p.to } : {}),
        },
        // Επιπλέον μέρες που ανοίγουμε (αργίες)
        ...(p.extra ?? []).map((date) => ({
          '@type': 'OpeningHoursSpecification',
          opens: p.open,
          closes: schemaTime(p.close),
          validFrom: date,
          validThrough: date,
        })),
        // Μέρες που είμαστε κλειστά: 00:00–00:00, όπως το ζητά η Google
        ...(p.closed ?? []).map((date) => ({
          '@type': 'OpeningHoursSpecification',
          opens: '00:00',
          closes: '00:00',
          validFrom: date,
          validThrough: date,
        })),
      ]),
      ...(info.phones[0] ? { telephone: info.phones[0] } : {}),
      // Όλα τα τηλέφωνα (σταθερό και κινητό), για κρατήσεις
      contactPoint: info.phones.map((telephone) => ({
        '@type': 'ContactPoint',
        telephone,
        contactType: 'reservations',
        availableLanguage: ['el', 'en'],
      })),
      ...(info.email ? { email: info.email } : {}),
      sameAs: Object.values(info.social).filter(Boolean),
    }

    // Συχνές ερωτήσεις (src/data/faq.js) ως FAQPage
    const faqld = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      about: { '@id': abs('/#restaurant') },
      mainEntity: faq[lang].map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.hours ? `${f.a} ${s.hoursLabel}: ${hoursText(lang, buildDate)}.` : f.a,
        },
      })),
    }
    const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

    return [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      // Επιτρέπει στη Google να δείχνει μεγάλη φωτογραφία δίπλα στο αποτέλεσμα
      `<meta name="robots" content="max-image-preview:large" />`,
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="el" href="${abs(pathOf('el', page))}" />`,
      `<link rel="alternate" hreflang="en" href="${abs(pathOf('en', page))}" />`,
      `<link rel="alternate" hreflang="x-default" href="${abs(pathOf('el', page))}" />`,
      `<meta name="theme-color" content="#0b2b3d" />`,
      `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
      `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
      // Η Google προτιμά εικονίδιο τουλάχιστον 48x48 (πολλαπλάσιο του 48) για το αποτέλεσμα αναζήτησης
      `<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />`,
      `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
      `<link rel="manifest" href="/site.webmanifest" />`,
      ...fontPreloads,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(info.name)}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:locale" content="${s.locale}" />`,
      `<meta property="og:locale:alternate" content="${seo[other].locale}" />`,
      `<meta property="og:image" content="${abs(ogImage)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(s.ogAlt)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      ...(isHome
        ? [
            `<link rel="preload" as="image" href="${first.src}" imagesrcset="${first.srcSmall} 960w, ${first.src} 1920w" imagesizes="100vw" fetchpriority="high" />`,
            ld(jsonld),
            ld(faqld),
            // Το βίντεο «Από την κουζίνα στο τραπέζι», ώστε να το βρίσκουν οι μηχανές αναζήτησης
            ld({
              '@context': 'https://schema.org',
              '@type': 'VideoObject',
              name: lang === 'el' ? 'Από την κουζίνα στο τραπέζι – Porto Marine' : 'From our kitchen to your table – Porto Marine',
              description:
                lang === 'el'
                  ? 'Η ποικιλία ψαριών του Porto Marine ετοιμάζεται στην κουζίνα και σερβίρεται σε τραπέζι δίπλα στη θάλασσα, στο Παλούκι Αμαλιάδας.'
                  : 'The Porto Marine fish platter is prepared in the kitchen and served at a table by the sea in Palouki, Amaliada.',
              thumbnailUrl: abs('/videos/porto-marine-waiter-fish-platter-poster.webp'),
              contentUrl: abs('/videos/porto-marine-waiter-fish-platter.mp4'),
              uploadDate: '2026-12-22',
              duration: 'PT12S',
              inLanguage: lang,
              publisher: { '@id': abs('/#restaurant') },
            }),
          ]
        : []),
      // Σελίδα μενού: ολόκληρο το μενού ως structured data, συνδεδεμένο με το εστιατόριο
      ...(page === 'menu'
        ? [
            ld({
              '@context': 'https://schema.org',
              '@graph': [
                menuSchema(lang, menuUrl),
                {
                  '@type': 'Restaurant',
                  '@id': abs('/#restaurant'),
                  name: info.name,
                  url: abs(pathOf(lang)),
                  hasMenu: { '@id': `${menuUrl}#menu` },
                },
              ],
            }),
          ]
        : []),
    ]
      .map((l) => '    ' + l)
      .join('\n')
      .trimStart()
  }

  function noscript(lang, page) {
    const s = seo[lang]
    const other = lang === 'en' ? 'el' : 'en'
    const phone = info.phones[0]
      ? `<p><a href="tel:${esc(info.phones[0].replace(/\s/g, ''))}">${esc(info.phones[0])}</a></p>`
      : ''
    return `<noscript>
      <main style="font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem">
        <h1>${esc(info.name)}</h1>
        <p>${esc(s.tagline)}</p>
        <p>${esc(s.hoursLabel)}:</p>
        <ul>${periods.map((p) => `<li>${esc(p.label[lang])}, ${p.open}–${p.close}</li>`).join('')}</ul>
        ${phone}
        <p><a href="${pathOf(other, page)}">${esc(s.otherLang)}</a></p>
      </main>
    </noscript>`
  }

  // llms.txt: σύντομη περιγραφή του μαγαζιού σε απλό κείμενο για τα AI μοντέλα (https://llmstxt.org)
  function llmsTxt() {
    const price = (p) => (p == null ? '' : [].concat(p).map((n) => `${n.toFixed(2)} €`).join(' / '))
    const menuLines = (lang) =>
      menu.categories
        .map((c) => {
          const items = c.items
            .map((i) => {
              const extra = [i.size?.[lang], i.desc?.[lang], i.frozen?.[lang]].filter(Boolean).join('; ')
              return `- ${i.name[lang]}${price(i.price) ? `: ${price(i.price)}` : ''}${extra ? ` (${extra})` : ''}`
            })
            .join('\n')
          return `### ${c.name[lang]}${c.note ? ` (${c.note[lang]})` : ''}\n${items}`
        })
        .join('\n\n')
    const aboutText = (lang) =>
      ['about.p1', 'about.p2', 'about.p3', 'about.p4'].map((k) => translations[lang][k]).join('\n\n')
    const faqLines = (lang) => faq[lang].map((f) => `**${f.q}**\n${f.a}`).join('\n\n')
    const el = seo.el
    const en = seo.en
    return `# ${info.name}

> ${el.tagline}. ${en.tagline}.

${el.description}

${en.description}

## Σχετικά

${aboutText('el')}

## About

${aboutText('en')}

## Στοιχεία / Details

- Διεύθυνση / Address: ${info.address.el}, ${info.postalCode} ${el.locality}, ${el.region}, Ελλάδα (${info.address.en}, ${en.locality} ${info.postalCode}, ${en.region}, Greece)
- Συντεταγμένες / Coordinates: ${info.coords.lat}, ${info.coords.lng}
- Χάρτης / Map: ${info.mapsUrl}
- Τηλέφωνο / Phone: ${info.phones.join(', ')}
${info.email ? `- Email: ${info.email}\n` : ''}- Κουζίνα / Cuisine: ${cuisine.join(', ')}
- Τιμές / Price range: ${priceRange}
- Περιοχές / Areas: ${areaServed.el.join(', ')} (${areaServed.en.join(', ')})
- Ωράριο: ${hoursText('el', buildDate)}
- Opening hours: ${hoursText('en', buildDate)}

## Σελίδες / Pages

- [Αρχική (ελληνικά)](${abs('/')}): μενού, φωτογραφίες, τοποθεσία, ωράριο, συχνές ερωτήσεις
- [Home (English)](${abs('/en/')}): menu, photos, location, opening hours, FAQ
- [Μενού με τιμές](${abs('/menu/')})
- [Menu with prices (English)](${abs('/en/menu/')})
${Object.entries(info.social)
  .filter(([, u]) => u)
  .map(([k, u]) => `- [${k}](${u})`)
  .join('\n')}

## Μενού

${menuLines('el')}

## Menu

${menuLines('en')}

## Συχνές ερωτήσεις

${faqLines('el')}

## FAQ

${faqLines('en')}
`
  }

  return {
    name: 'porto-marine-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = ctx.filename || ctx.path || ''
        const lang = /[\\/]en[\\/]/.test(file) ? 'en' : 'el'
        const page = /[\\/]404\.html$/.test(file)
          ? 'notfound'
          : /[\\/]privacy[\\/]index\.html$/.test(file)
            ? 'privacy'
            : /[\\/]menu[\\/]index\.html$/.test(file)
              ? 'menu'
              : 'home'
        return html.replace('<!--seo-head-->', head(lang, page)).replace('<!--seo-body-->', noscript(lang, page))
      },
    },
    generateBundle() {
      const alternates = (page) =>
        ['el', 'en']
          .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(pathOf(l, page))}"/>`)
          .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathOf('el', page))}"/>`)
          .join('\n')
      const urls = pages
        .flatMap((page) =>
          ['el', 'en'].map(
            (l) =>
              `  <url>\n    <loc>${abs(pathOf(l, page))}</loc>\n    <lastmod>${buildDate}</lastmod>\n${alternates(page)}\n  </url>`,
          ),
        )
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
      })
      // Τα AI bots αναφέρονται ρητά: έτσι φαίνεται ότι επιτρέπονται (ChatGPT, Claude, Perplexity, Gemini κ.ά.)
      const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot']
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\n${aiBots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`,
      })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
    },
  }
}
