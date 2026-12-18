// Τα πιάτα/κατηγορίες που ξεχωρίζουν στην αρχική (ενότητα «Μενού»).
// cat: η κατηγορία στο menu.json · item: (προαιρετικά) το όνομα του πιάτου στα ελληνικά, ακριβώς όπως στο menu.json
// text: (προαιρετικά) μικρή περιγραφή · perKilo: true αν οι τιμές είναι ανά κιλό.
// Οι τιμές βγαίνουν αυτόματα από το menu.json.
const highlights = [
  {
    cat: 'thalassina',
    text: {
      el: 'Χταπόδι ψητό με φάβα, καλαμαράκια, γαρίδες σαγανάκι, μύδια αχνιστά, γαριδομακαρονάδα και κριθαρότο θαλασσινών.',
      en: 'Grilled octopus with fava, calamari, shrimp saganaki, steamed mussels, shrimp pasta and seafood orzotto.',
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
  {
    cat: 'kreatika',
    text: {
      el: 'Χοιρινή και μοσχαρίσια μπριζόλα, πανσέτα, φιλέτο κοτόπουλο, λουκάνικο, κεμπάπ και μπιφτέκι μόσχου.',
      en: 'Pork chop, beef steak, pork belly, chicken fillet, sausage, kebab and veal bifteki.',
    },
  },
  {
    cat: 'pasta',
    text: {
      el: 'Καρμπονάρα, ναπολιτέν, μπολονέζ, πένες με κοτόπουλο και ριζότο μανιταριών, λαχανικών ή κοτόπουλο.',
      en: 'Carbonara, napoletana, bolognese, penne with chicken, and mushroom, vegetable or chicken risotto.',
    },
  },
]

export default highlights
