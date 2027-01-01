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
      el: 'Συναγρίδα, φαγκρί, σφυρίδα, μπαρμπούνια και τηγανητά ψαράκια. Επίσης τσιπούρα και λαβράκι ιχθυοτροφείου.',
      en: 'Common dentex, red porgy, grouper, red mullet and fried small fish. Also farmed sea bream and sea bass.',
    },
  },
  {
    cat: 'kreatika',
    text: {
      el: 'Αρνίσια παϊδάκια, χοιρινή και μοσχαρίσια μπριζόλα, πανσέτα, φιλέτο κοτόπουλο, κεμπάπ, λουκάνικο και μπιφτέκι.',
      en: 'Lamb chops, pork chop, beef steak, pork belly, chicken fillet, kebab, sausage and bifteki.',
    },
  },
  {
    cat: 'pasta',
    text: {
      el: 'Καρμπονάρα, πένες με κοτόπουλο, κοτόπουλο α λα κρεμ με νιόκι, ριζότο μανιταριών ή κοτόπουλο και ψαρονέφρι σοτέ.',
      en: 'Carbonara, penne with chicken, chicken à la crème with gnocchi, mushroom or chicken risotto and sautéed pork tenderloin.',
    },
  },
]

export default highlights
