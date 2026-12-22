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
    src: '/images/porto-marine-seafood-orzo-mussels-shrimp.webp',
    thumb: '/images/porto-marine-seafood-orzo-mussels-shrimp-thumb.webp',
    small: '/images/porto-marine-seafood-orzo-mussels-shrimp-480.webp',
    alt: { el: 'Κριθαρότο θαλασσινών με γαρίδες και μύδια', en: 'Seafood orzo with prawns and mussels' },
  },
  {
    src: '/images/porto-marine-red-mullet-fried.webp',
    thumb: '/images/porto-marine-red-mullet-fried-thumb.webp',
    small: '/images/porto-marine-red-mullet-fried-480.webp',
    alt: { el: 'Τηγανητά μπαρμπούνια', en: 'Fried red mullet' },
  },
  {
    src: '/images/porto-marine-lobster-spaghetti.webp',
    thumb: '/images/porto-marine-lobster-spaghetti-thumb.webp',
    small: '/images/porto-marine-lobster-spaghetti-480.webp',
    alt: { el: 'Αστακός με σάλτσα ντομάτας και μακαρονάδα', en: 'Lobster in tomato sauce with spaghetti' },
  },
  {
    src: '/images/porto-marine-grilled-lobster-vegetables.webp',
    thumb: '/images/porto-marine-grilled-lobster-vegetables-thumb.webp',
    small: '/images/porto-marine-grilled-lobster-vegetables-480.webp',
    alt: { el: 'Ψητός αστακός με λαχανικά', en: 'Grilled lobster with vegetables' },
  },
  {
    src: '/images/porto-marine-waiter-cocktails-beach.webp',
    thumb: '/images/porto-marine-waiter-cocktails-beach-thumb.webp',
    small: '/images/porto-marine-waiter-cocktails-beach-480.webp',
    alt: { el: 'Σερβιτόρος του Porto Marine με κοκτέιλ, με θέα την παραλία', en: 'A Porto Marine waiter carrying cocktails, looking out over the beach' },
  },
  {
    src: '/images/porto-marine-cocktail-sea-view-bar.webp',
    thumb: '/images/porto-marine-cocktail-sea-view-bar-thumb.webp',
    small: '/images/porto-marine-cocktail-sea-view-bar-480.webp',
    alt: { el: 'Κοκτέιλ στο μπαρ, με θέα τη θάλασσα κάτω από την καλαμωτή', en: 'A cocktail on the bar, with a sea view under the reed shade' },
  },
  {
    src: '/images/porto-marine-sunset-beach-harbor-lights.webp',
    thumb: '/images/porto-marine-sunset-beach-harbor-lights-thumb.webp',
    small: '/images/porto-marine-sunset-beach-harbor-lights-480.webp',
    alt: { el: 'Ηλιοβασίλεμα πάνω από την παραλία και το λιμανάκι, με αναμμένα φώτα', en: 'Sunset over the beach and the small harbour, with the lights on' },
  },
]
export default photos