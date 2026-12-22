// src: 1600px (μεγέθυνση/lightbox), thumb: 900px (grid). Στο public/images/
// small: (προαιρετικό) έκδοση 480px για κινητά. Αν δεν υπάρχει, απλώς παραλείψτε τη γραμμή.
const photos = [
  {
    src: '/images/porto-marine-grilled-fish-platter-lemon.webp',
    thumb: '/images/porto-marine-grilled-fish-platter-lemon-thumb.webp',
    small: '/images/porto-marine-grilled-fish-platter-lemon-480.webp',
    alt: { el: 'Πιατέλα με ψητά φρέσκα ψάρια και λεμόνι', en: 'Platter of grilled fresh fish with lemon' },
  },
  {
    src: '/images/porto-marine-shrimp-spaghetti.webp',
    thumb: '/images/porto-marine-shrimp-spaghetti-thumb.webp',
    small: '/images/porto-marine-shrimp-spaghetti-480.webp',
    alt: { el: 'Γαριδομακαρονάδα σε μπλε κεραμικό πιάτο', en: 'Shrimp spaghetti on a blue ceramic plate' },
  },
  {
    src: '/images/porto-marine-latte-art-beach-path.webp',
    thumb: '/images/porto-marine-latte-art-beach-path-thumb.webp',
    small: '/images/porto-marine-latte-art-beach-path-480.webp',
    alt: { el: 'Καφές με latte art στο μονοπάτι προς την παραλία', en: 'A latte with latte art on the path down to the beach' },
  },
  {
    src: '/images/porto-marine-seafood-orzo-mussels-shrimp.webp',
    thumb: '/images/porto-marine-seafood-orzo-mussels-shrimp-thumb.webp',
    small: '/images/porto-marine-seafood-orzo-mussels-shrimp-480.webp',
    alt: { el: 'Κριθαρότο θαλασσινών με γαρίδες και μύδια', en: 'Seafood orzo with prawns and mussels' },
  },
  {
    src: '/images/porto-marine-waiter-cocktails-beach.webp',
    thumb: '/images/porto-marine-waiter-cocktails-beach-thumb.webp',
    small: '/images/porto-marine-waiter-cocktails-beach-480.webp',
    alt: { el: 'Σερβιτόρος του Porto Marine με κοκτέιλ, με θέα την παραλία', en: 'A Porto Marine waiter carrying cocktails, looking out over the beach' },
  },
  {
    src: '/images/porto-marine-pita-wrap-fries-tzatziki.webp',
    thumb: '/images/porto-marine-pita-wrap-fries-tzatziki-thumb.webp',
    small: '/images/porto-marine-pita-wrap-fries-tzatziki-480.webp',
    alt: { el: 'Πίτα με κρέας, πατάτες, ντομάτα και τζατζίκι', en: 'Pita wrap with meat, fries, tomato and tzatziki' },
  },
  {
    src: '/images/porto-marine-garden-sea-view-day-gallery.webp',
    thumb: '/images/porto-marine-garden-sea-view-day-thumb.webp',
    small: '/images/porto-marine-garden-sea-view-day-480.webp',
    alt: { el: 'Ο κήπος του Porto Marine τη μέρα, με θέα την παραλία και τη θάλασσα', en: 'The Porto Marine garden by day, looking out over the beach and the sea' },
  },
  {
    src: '/images/porto-marine-cocktail-sea-view-bar.webp',
    thumb: '/images/porto-marine-cocktail-sea-view-bar-thumb.webp',
    small: '/images/porto-marine-cocktail-sea-view-bar-480.webp',
    alt: { el: 'Κοκτέιλ στο μπαρ, με θέα τη θάλασσα κάτω από την καλαμωτή', en: 'A cocktail on the bar, with a sea view under the reed shade' },
  },
  {
    src: '/images/porto-marine-feta-salad-dressing.webp',
    thumb: '/images/porto-marine-feta-salad-dressing-thumb.webp',
    small: '/images/porto-marine-feta-salad-dressing-480.webp',
    alt: { el: 'Σαλάτα με φέτα, ντοματίνια και dressing', en: 'Salad with feta, cherry tomatoes and dressing' },
  },
  {
    src: '/images/porto-marine-coffee-bar-sea-view.webp',
    thumb: '/images/porto-marine-coffee-bar-sea-view-thumb.webp',
    small: '/images/porto-marine-coffee-bar-sea-view-480.webp',
    alt: { el: 'Κρύος καφές στο μπαρ, με θέα τα τραπέζια και τη θάλασσα', en: 'An iced coffee on the bar, looking out over the tables and the sea' },
  },
  {
    src: '/images/porto-marine-beach-flowers-harbour.webp',
    thumb: '/images/porto-marine-beach-flowers-harbour-thumb.webp',
    small: '/images/porto-marine-beach-flowers-harbour-480.webp',
    alt: { el: 'Ανθισμένα λουλούδια δίπλα στην παραλία, με το λιμανάκι στο βάθος', en: 'Flowers in bloom by the beach, with the small harbour behind' },
  },
  {
    src: '/images/porto-marine-sunset-beach-harbor-lights.webp',
    thumb: '/images/porto-marine-sunset-beach-harbor-lights-thumb.webp',
    small: '/images/porto-marine-sunset-beach-harbor-lights-480.webp',
    alt: { el: 'Ηλιοβασίλεμα πάνω από την παραλία και το λιμανάκι, με αναμμένα φώτα', en: 'Sunset over the beach and the small harbour, with the lights on' },
  },
]
export default photos