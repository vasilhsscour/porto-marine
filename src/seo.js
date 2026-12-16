// SEO κείμενα και ρυθμίσεις. Διαβάζονται στο build από το vite-plugin-seo.js
import info from './data/info.js'

const hours = `${info.hours.open}–${info.hours.close}`

export const ogImage = '/images/og-porto-marine.jpg'
export const cuisine = ['Greek', 'Seafood', 'Mediterranean']
export const priceRange = '€€'

export const seo = {
  el: {
    locale: 'el_GR',
    title: 'Porto Marine – Ψαροταβέρνα στο Παλούκι Αμαλιάδας, Ηλεία',
    description: `Φρέσκο ψάρι, θαλασσινά και ψητά δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας, κοντά στην Κουρούτα. Μενού, ωράριο (${hours}) και χάρτης.`,
    tagline: 'Ψαροταβέρνα και εστιατόριο δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας, Ηλεία',
    locality: 'Παλούκι Αμαλιάδας',
    region: 'Ηλεία',
    hoursLabel: 'Καθημερινά',
    ogAlt: 'Το εστιατόριο Porto Marine φωτισμένο το βράδυ',
    otherLang: 'English',
  },
  en: {
    locale: 'en_US',
    title: 'Porto Marine – Seafood Taverna by the Sea in Palouki, Ilia',
    description: `Fresh fish, seafood and grills by the sea in Palouki, Amaliada, close to Kourouta beach, Ilia. Menu, opening hours (${hours}) and map.`,
    tagline: 'Seafood taverna and restaurant by the sea in Palouki, Amaliada, Ilia',
    locality: 'Palouki, Amaliada',
    region: 'Ilia',
    hoursLabel: 'Every day',
    ogAlt: 'Porto Marine restaurant lit up at night',
    otherLang: 'Ελληνικά',
  },
}
