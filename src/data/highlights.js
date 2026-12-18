// Τα πιάτα/κατηγορίες που ξεχωρίζουν στην αρχική (ενότητα «Μενού»).
// cat: η κατηγορία στο menu.json · item: (προαιρετικά) το όνομα του πιάτου στα ελληνικά, ακριβώς όπως στο menu.json
// text: (προαιρετικά) μικρή περιγραφή · perKilo: true αν οι τιμές είναι ανά κιλό.
// Οι τιμές βγαίνουν αυτόματα από το menu.json.
const highlights = [
  {
    cat: 'thalassina',
    text: {
      el: 'Χταπόδι ψητό με φάβα, καλαμαράκια, γαρίδες σαγανάκι, μύδια αχνιστά και κριθαρότο θαλασσινών.',
      en: 'Grilled octopus with fava, calamari, shrimp saganaki, steamed mussels and seafood orzotto.',
    },
  },
  {
    cat: 'psaria',
    perKilo: true,
    text: {
      el: 'Συναγρίδα, φαγκρί, σφυρίδα, μπαρμπούνια, τσιπούρα, λαβράκι και τηγανητά ψαράκια.',
      en: 'Common dentex, red porgy, grouper, red mullet, sea bream, sea bass and fried small fish.',
    },
  },
  { cat: 'thalassina', item: 'Γαριδομακαρονάδα' },
  { cat: 'pasta', item: 'Ριζότο Μανιταριών' },
]

export default highlights
