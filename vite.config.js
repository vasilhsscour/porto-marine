import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import seoPlugin from './vite-plugin-seo.js'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))
const root = r('.')

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, '')
  const siteUrl = env.VITE_SITE_URL || 'https://www.portomarine.gr'

  if (mode === 'production' && siteUrl.includes('example.com')) {
    console.warn('\n⚠  Βάλε το πραγματικό domain στο VITE_SITE_URL (αρχείο .env) πριν το deploy.\n')
  }

  // Ημερομηνία του build (ΕΕΕΕ-ΜΜ-ΗΗ, ώρα Ελλάδας), για το ωράριο της προαποδοσμένης σελίδας
  const buildDate =
    env.BUILD_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Athens' })

  return {
    define: { 'import.meta.env.VITE_BUILD_DATE': JSON.stringify(buildDate) },
    plugins: [react(), tailwindcss(), seoPlugin(siteUrl, buildDate)],
    build: {
      // Σελίδες: / (ελληνικά), /en/ (αγγλικά), το μενού, η πολιτική απορρήτου και η σελίδα 404 στις δύο γλώσσες
      rollupOptions: {
        input: {
          main: r('index.html'),
          en: r('en/index.html'),
          menu: r('menu/index.html'),
          'en-menu': r('en/menu/index.html'),
          privacy: r('privacy/index.html'),
          'en-privacy': r('en/privacy/index.html'),
          // Σελίδα 404 (το Netlify τη δείχνει μόνο του για διευθύνσεις που δεν υπάρχουν).
          // Μία για όλες τις γλώσσες: διαλέγει γλώσσα από τον browser (src/notfound.jsx)
          notfound: r('404.html'),
        },
      },
    },
  }
})