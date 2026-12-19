// SEO κείμενα και ρυθμίσεις. Διαβάζονται στο build από το vite-plugin-seo.js
export const ogImage = '/images/og-porto-marine.jpg'
export const cuisine = ['Greek', 'Seafood', 'Mediterranean']
export const priceRange = '€€'
// Περιοχές που εξυπηρετούμε (structured data: areaServed)
export const areaServed = {
  el: ['Παλούκι', 'Κουρούτα', 'Αμαλιάδα', 'Γαστούνη', 'Πύργος', 'Ηλεία'],
  en: ['Palouki', 'Kourouta', 'Amaliada', 'Gastouni', 'Pyrgos', 'Ilia'],
}

export const seo = {
  el: {
    locale: 'el_GR',
    title: 'Porto Marine – Ψαροταβέρνα & Εστιατόριο στο Παλούκι Αμαλιάδας',
    description: `Ψαροταβέρνα δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας, κοντά στην Κουρούτα, Πύργο και Γαστούνη. Φρέσκο ψάρι, θαλασσινά, ψητά. Μενού, ωράριο, χάρτης.`,
    tagline: 'Ψαροταβέρνα και εστιατόριο δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας, Ηλεία',
    locality: 'Παλούκι Αμαλιάδας',
    region: 'Ηλεία',
    hoursLabel: 'Ωράριο',
    privacyTitle: 'Πολιτική απορρήτου – Porto Marine',
    privacyDescription: 'Πώς η ιστοσελίδα του Porto Marine επεξεργάζεται προσωπικά δεδομένα και ποια δικαιώματα έχετε (GDPR).',
    notFoundTitle: 'Η σελίδα δεν βρέθηκε – Porto Marine',
    menuTitle: 'Μενού και τιμές – Porto Marine, ψαροταβέρνα στο Παλούκι Αμαλιάδας',
    menuDescription: 'Το μενού του Porto Marine με τιμές: φρέσκα ψάρια ανά κιλό, θαλασσινά, γαριδομακαρονάδα, ριζότο, ψητά, σαλάτες και παιδικό μενού.',
    ogAlt: 'Το εστιατόριο Porto Marine φωτισμένο το βράδυ',
    otherLang: 'English',
  },
  en: {
    locale: 'en_US',
    title: 'Porto Marine – Seafood Taverna & Restaurant in Palouki, Amaliada',
    description: `Seafood taverna by the sea in Palouki, Amaliada, near Kourouta beach, Pyrgos and Gastouni (Ilia). Fresh fish, seafood, grills. Menu, hours and map.`,
    tagline: 'Seafood taverna and restaurant by the sea in Palouki, Amaliada, Ilia',
    locality: 'Palouki, Amaliada',
    region: 'Ilia',
    hoursLabel: 'Opening hours',
    privacyTitle: 'Privacy policy – Porto Marine',
    privacyDescription: 'How the Porto Marine website processes personal data and what your rights are (GDPR).',
    notFoundTitle: 'Page not found – Porto Marine',
    menuTitle: 'Menu and prices – Porto Marine, seafood taverna in Palouki, Amaliada',
    menuDescription: 'The Porto Marine menu with prices: fresh fish by the kilo, seafood, shrimp pasta, risotto, grills, salads and a kids’ menu.',
    ogAlt: 'Porto Marine restaurant lit up at night',
    otherLang: 'Ελληνικά',
  },
}
