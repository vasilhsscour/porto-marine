// Τρέχει μετά το build (npm run build). Βάζει μέσα στο <div id="root"> κάθε σελίδας
// το έτοιμο HTML της, ώστε Google, Bing και AI bots (ChatGPT, Claude, Perplexity)
// να διαβάζουν μενού, κείμενα και ωράριο χωρίς να τρέξουν JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const r = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url))
const { render } = await import(pathToFileURL(r('dist-ssr/entry-server.js')).href)

const pages = [
  { file: 'dist/index.html', lang: 'el', page: 'home' },
  { file: 'dist/en/index.html', lang: 'en', page: 'home' },
  { file: 'dist/menu/index.html', lang: 'el', page: 'menu' },
  { file: 'dist/en/menu/index.html', lang: 'en', page: 'menu' },
  { file: 'dist/privacy/index.html', lang: 'el', page: 'privacy' },
  { file: 'dist/en/privacy/index.html', lang: 'en', page: 'privacy' },
  { file: 'dist/404.html', lang: 'el', page: 'notfound' },
  { file: 'dist/en/404.html', lang: 'en', page: 'notfound' },
]

for (const { file, lang, page } of pages) {
  const path = r(file)
  const html = await readFile(path, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`Δεν βρέθηκε το ${marker} στο ${file}`)
  // Με prerender το περιεχόμενο υπάρχει ήδη, οπότε το <noscript> δεν χρειάζεται πια
  const out = html
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')
    .replace(marker, () => `<div id="root">${render(lang, page)}</div>`)
  await writeFile(path, out)
  console.log(`prerender: ${file}`)
}

await rm(r('dist-ssr'), { recursive: true, force: true })
