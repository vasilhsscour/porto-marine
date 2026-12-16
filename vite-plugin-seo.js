import info from './src/data/info.js'
import slides from './src/data/slides.js'
import { seo, ogImage, cuisine, priceRange } from './src/seo.js'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const pathOf = (lang) => (lang === 'en' ? '/en/' : '/')
const schemaTime = (t) => (t === '24:00' ? '00:00' : t)
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function seoPlugin(siteUrl) {
  const site = siteUrl.replace(/\/+$/, '')
  const abs = (p) => site + p

  function head(lang) {
    const s = seo[lang]
    const other = lang === 'en' ? 'el' : 'en'
    const url = abs(pathOf(lang))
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
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: info.hours.open, closes: schemaTime(info.hours.close) },
      ],
      ...(info.phones[0] ? { telephone: info.phones[0] } : {}),
      ...(info.email ? { email: info.email } : {}),
      sameAs: Object.values(info.social).filter(Boolean),
    }

    return [
      `<title>${esc(s.title)}</title>`,
      `<meta name="description" content="${esc(s.description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" hreflang="el" href="${abs('/')}" />`,
      `<link rel="alternate" hreflang="en" href="${abs('/en/')}" />`,
      `<link rel="alternate" hreflang="x-default" href="${abs('/')}" />`,
      `<meta name="theme-color" content="#0b2b3d" />`,
      `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
      `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
      `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
      `<link rel="manifest" href="/site.webmanifest" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(info.name)}" />`,
      `<meta property="og:title" content="${esc(s.title)}" />`,
      `<meta property="og:description" content="${esc(s.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:locale" content="${s.locale}" />`,
      `<meta property="og:locale:alternate" content="${seo[other].locale}" />`,
      `<meta property="og:image" content="${abs(ogImage)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${esc(s.ogAlt)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<link rel="preload" as="image" href="${first.src}" imagesrcset="${first.srcSmall} 960w, ${first.src} 1920w" imagesizes="100vw" fetchpriority="high" />`,
      `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>`,
    ]
      .map((l) => '    ' + l)
      .join('\n')
      .trimStart()
  }

  function noscript(lang) {
    const s = seo[lang]
    const other = lang === 'en' ? 'el' : 'en'
    const phone = info.phones[0]
      ? `<p><a href="tel:${esc(info.phones[0].replace(/\s/g, ''))}">${esc(info.phones[0])}</a></p>`
      : ''
    return `<noscript>
      <main style="font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem">
        <h1>${esc(info.name)}</h1>
        <p>${esc(s.tagline)}</p>
        <p>${esc(s.hoursLabel)}: ${info.hours.open}–${info.hours.close}</p>
        ${phone}
        <p><a href="${pathOf(other)}">${esc(s.otherLang)}</a></p>
      </main>
    </noscript>`
  }

  return {
    name: 'porto-marine-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const lang = /[\\/]en[\\/]index\.html$/.test(ctx.filename || ctx.path || '') ? 'en' : 'el'
        return html.replace('<!--seo-head-->', head(lang)).replace('<!--seo-body-->', noscript(lang))
      },
    },
    generateBundle() {
      const alternates = ['el', 'en']
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(pathOf(l))}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs('/')}"/>`)
        .join('\n')
      const urls = ['el', 'en']
        .map((l) => `  <url>\n    <loc>${abs(pathOf(l))}</loc>\n${alternates}\n  </url>`)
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
