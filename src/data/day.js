// Φωτογραφίες της αρχικής: πρώτη οθόνη και «Η μέρα μας» (πρωί, μεσημέρι, βράδυ).
// Αρχεία στο public/images/. src: η μεγάλη έκδοση, srcSet: όλα τα μεγέθη με το πλάτος τους.
// Τα κείμενα είναι στο src/i18n/translations.js (hero.*, day.*).
const img = '/images/porto-marine-'
const sizes3 = (name, width) => `${img}${name}-480.webp 480w, ${img}${name}-thumb.webp 900w, ${img}${name}.webp ${width}w`

const day = {
  hero: {
    src: `${img}garden-sea-view-day.webp`,
    srcSet: `${img}garden-sea-view-day-small.webp 960w, ${img}garden-sea-view-day.webp 1920w`,
    sizes: '(min-width: 1024px) 58vw, 100vw',
    alt: {
      el: 'Τραπέζια κάτω από τα δέντρα στον κήπο του Porto Marine, με θέα την αμμουδιά και τη θάλασσα',
      en: 'Tables under the trees in the Porto Marine garden, looking out over the sandy beach and the sea',
    },
  },
  path: {
    src: `${img}latte-art-beach-path.webp`,
    srcSet: sizes3('latte-art-beach-path', 1086),
    sizes: '(min-width: 1024px) 560px, 100vw',
    alt: {
      el: 'Καφές με σχέδιο στο γάλα, στο μονοπάτι που οδηγεί στην παραλία',
      en: 'Coffee with latte art on the path leading to the beach',
    },
  },
  freddo: {
    src: `${img}freddo-sea-view-bar.webp`,
    srcSet: sizes3('freddo-sea-view-bar', 1600),
    sizes: '(min-width: 1024px) 340px, 60vw',
    alt: {
      el: 'Κρύος καφές στον ξύλινο πάγκο, με θέα την παραλία',
      en: 'Iced coffee on the wooden bar, looking out over the beach',
    },
  },
  fish: {
    src: `${img}grilled-fish-platter-lemon.webp`,
    srcSet: sizes3('grilled-fish-platter-lemon', 1080),
    sizes: '(min-width: 1024px) 58vw, 100vw',
    alt: { el: 'Πιατέλα με ψητά ψάρια και λεμόνι', en: 'Platter of grilled fish with lemon' },
  },
  sunset: {
    src: `${img}sunset-beach-clouds.webp`,
    srcSet: `${img}sunset-beach-clouds-small.webp 960w, ${img}sunset-beach-clouds.webp 1920w`,
    sizes: '100vw',
    alt: {
      el: 'Ηλιοβασίλεμα με σύννεφα πάνω από την αμμουδιά του Παλουκιού',
      en: 'Sunset with clouds over the sandy beach at Palouki',
    },
  },
}

// Δύο πιάτα με φωτογραφία. item: το όνομα στα ελληνικά, ακριβώς όπως στο menu.json.
// Τιμή, περιγραφή και σημείωση για κατεψυγμένα βγαίνουν αυτόματα από εκεί
// (αν το πιάτο δεν υπάρχει στον τρέχοντα κατάλογο, δεν εμφανίζεται).
export const dishes = [
  {
    item: 'Γαριδομακαρονάδα',
    src: `${img}shrimp-spaghetti.webp`,
    srcSet: sizes3('shrimp-spaghetti', 1080),
    alt: { el: 'Γαριδομακαρονάδα σε μπλε πιάτο', en: 'Shrimp spaghetti on a blue plate' },
  },
  {
    item: 'Κριθαρότο Θαλασσινών',
    src: `${img}seafood-orzo-mussels-shrimp.webp`,
    srcSet: sizes3('seafood-orzo-mussels-shrimp', 1024),
    alt: { el: 'Κριθαρότο με μύδια και γαρίδες', en: 'Orzotto with mussels and shrimp' },
  },
]

export default day
