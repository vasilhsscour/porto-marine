// src: 1600px (μεγέθυνση/lightbox), thumb: 900px (grid). Στο public/images/
// small: (προαιρετικό) έκδοση 480px για κινητά. Αν δεν υπάρχει, απλώς παραλείψτε τη γραμμή.
const photos = [
  {
    src: '/images/porto-marine-risotto-mussels-shrimp.webp',
    thumb: '/images/porto-marine-risotto-mussels-shrimp-thumb.webp',
    small: '/images/porto-marine-risotto-mussels-shrimp-480.webp',
    alt: { el: 'Ριζότο με μύδια και γαρίδες, με σάλτσα βαλσάμικου', en: 'Risotto with mussels and shrimp, drizzled with balsamic' },
  },
  {
    src: '/images/porto-marine-chicken-creamy-sauce.webp',
    thumb: '/images/porto-marine-chicken-creamy-sauce-thumb.webp',
    small: '/images/porto-marine-chicken-creamy-sauce-480.webp',
    alt: { el: 'Κοτόπουλο σε κρεμώδη σάλτσα σε μαύρο πιάτο', en: 'Chicken in a creamy sauce on a black plate' },
  },
  {
    src: '/images/porto-marine-feta-salad-dressing.webp',
    thumb: '/images/porto-marine-feta-salad-dressing-thumb.webp',
    small: '/images/porto-marine-feta-salad-dressing-480.webp',
    alt: { el: 'Σαλάτα με φέτα, ντοματίνια και dressing', en: 'Salad with feta, cherry tomatoes and dressing' },
  },
  {
    src: '/images/porto-marine-pita-wrap-fries-tzatziki.webp',
    thumb: '/images/porto-marine-pita-wrap-fries-tzatziki-thumb.webp',
    small: '/images/porto-marine-pita-wrap-fries-tzatziki-480.webp',
    alt: { el: 'Πίτα με κρέας, πατάτες, ντομάτα και τζατζίκι', en: 'Pita wrap with meat, fries, tomato and tzatziki' },
  },
  {
    src: '/images/porto-marine-garden-lounge-pergola-night.webp',
    thumb: '/images/porto-marine-garden-lounge-pergola-night-thumb.webp',
    small: '/images/porto-marine-garden-lounge-pergola-night-480.webp',
    alt: { el: 'Καθιστικό στον κήπο με πέργκολα το βράδυ', en: 'Garden lounge area under a pergola at night' },
  },
  {
    src: '/images/porto-marine-dinner-table-pasta-salad-risotto.webp',
    thumb: '/images/porto-marine-dinner-table-pasta-salad-risotto-thumb.webp',
    small: '/images/porto-marine-dinner-table-pasta-salad-risotto-480.webp',
    alt: { el: 'Τραπέζι με σαλάτα, ζυμαρικά, ριζότο και κρεμώδες πιάτο', en: 'Dinner table with salad, pasta, risotto and a creamy dish' },
  },
  {
    src: '/images/porto-marine-garden-sea-view-day-gallery.webp',
    thumb: '/images/porto-marine-garden-sea-view-day-thumb.webp',
    small: '/images/porto-marine-garden-sea-view-day-480.webp',
    alt: { el: 'Ο κήπος του Porto Marine τη μέρα, με θέα την παραλία και τη θάλασσα', en: 'The Porto Marine garden by day, looking out over the beach and the sea' },
  },
  {
    src: '/images/porto-marine-freddo-espresso-sea-view.webp',
    thumb: '/images/porto-marine-freddo-espresso-sea-view-thumb.webp',
    small: '/images/porto-marine-freddo-espresso-sea-view-480.webp',
    alt: { el: 'Freddo espresso στο μπαρ, με θέα τη θάλασσα κάτω από την καλαμωτή', en: 'Freddo espresso on the bar, with a sea view under the reed shade' },
  },
  {
    src: '/images/porto-marine-sunset-beach-harbor-lights.webp',
    thumb: '/images/porto-marine-sunset-beach-harbor-lights-thumb.webp',
    small: '/images/porto-marine-sunset-beach-harbor-lights-480.webp',
    alt: { el: 'Ηλιοβασίλεμα πάνω από την παραλία και το λιμανάκι, με αναμμένα φώτα', en: 'Sunset over the beach and the small harbour, with the lights on' },
  },
]
export default photos