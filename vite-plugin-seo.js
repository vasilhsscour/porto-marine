import info from './src/data/info.js'
import slides from './src/data/slides.js'
import { periods } from './src/data/schedule.js'
import { seo, ogImage, cuisine, priceRange } from './src/seo.js'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// page: 'home' (/ και /en/) ή 'privacy' (/privacy/ και /en/privacy/)
const pathOf = (lang, page = 'home') => (lang === 'en' ? '/en/' : '/') + (page === 'privacy' ? 'privacy/' : '')
const schemaTime = (t) => (t === '24:00' ? '00:00' : t)
const DAYS = {
  daily: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  weekends: ['Saturday', 'Sunday'],
}

export default function seoPlugin(siteUrl) {
  const site = siteUrl.replace(/\/+$/, '')
  const abs = (p) => site + p

  function head(lang, page) {
    const s = seo[lang]
    const other = lang === 'en' ? 'el' : 'en'
    const url = abs(pathOf(lang, page))
    const isHome = page === 'home'
    const title = isHome ? s.title : s.privacyTitle
    const description = isHome ? s.description : s.privacyDescription
    const first = slides[0]

    const jsonld = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      '@id': abs('/#restaurant'),
      name: info.name,
      url,
      description: s.description,
      image: [abs(ogImage), abs('/images/porto-marine-outdoor-dining-white-chairs.webp')],
      servesCuisine: cuisine,
      priceRange,
      hasMenu: `${url}#menu`,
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
      openingHoursSpecification: periods.map((p) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: DAYS[p.days],
        opens: p.open,
        closes: schemaTime(p.close),
        validFrom: p.from,
        ...(p.to ? { validThrough: p.to } : {}),
      })),
      ...(info.phones[0] ? { telephone: info.phones[0] } : {}),
      ...(info.email ? { email: info.email } : {}),
      sameAs: Object.values(info.social).filter(Boolean),
    }

    return [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="el" href="${abs(pathOf('el', page))}" />`,
      `<link rel="alternate" hreflang="en" href="${abs(pathOf('en', page))}" />`,
      `<link rel="alternate" hreflang="x-default" href="${abs(pathOf('el', page))}" />`,
      `<meta name="theme-color" content="#0b2b3d" />`,
      `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
      `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
      `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
      `<link rel="manifest" href="/site.webmanifest" />`,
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
            `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>`,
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

  return {
    name: 'porto-marine-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = ctx.filename || ctx.path || ''
        const lang = /[\\/]en[\\/]/.test(file) ? 'en' : 'el'
        const page = /[\\/]privacy[\\/]index\.html$/.test(file) ? 'privacy' : 'home'
        return html.replace('<!--seo-head-->', head(lang, page)).replace('<!--seo-body-->', noscript(lang, page))
      },
    },
    generateBundle() {
      const alternates = (page) =>
        ['el', 'en']
          .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(pathOf(l, page))}"/>`)
          .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathOf('el', page))}"/>`)
          .join('\n')
      const urls = ['home', 'privacy']
        .flatMap((page) =>
          ['el', 'en'].map((l) => `  <url>\n    <loc>${abs(pathOf(l, page))}</loc>\n${alternates(page)}\n  </url>`),
        )
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`,
      })
    },
  }
}
