// Κεντρικά στοιχεία του μαγαζιού: αλλάζουν εδώ και ενημερώνονται παντού
const info = {
  name: 'Porto Marine',
  // Το πρώτο τηλέφωνο χρησιμοποιείται και στο κουμπί «Κάλεσέ μας» του navbar.
  phones: ['+30 26220 21811', '+30 698 423 9854'],
  email: 'info@portomarine.gr',
  address: { el: 'Παραλία Παλουκίου', en: 'Palouki beach' }, // ίδια διατύπωση παντού (site, Google, Facebook, καταλόγους)
  postalCode: '272 00',
  // Ωράριο ανά περίοδο (εποχικό). Ημερομηνίες: ΕΕΕΕ-ΜΜ-ΗΗ, και το from και το to μετράνε.
  // days: 'daily' (καθημερινά) ή 'weekends' (Σάββατο και Κυριακή).
  // extra: (προαιρετικά) επιπλέον μέρες που ανοίγουμε, π.χ. αργίες μέσα στην εβδομάδα. Γράψτε τες και στο label.
  // closed: (προαιρετικά) μέρες μέσα στην περίοδο που είμαστε κλειστά. Γράψτε τες και στο label.
  // Χωρίς to: ισχύει χωρίς ημερομηνία λήξης. Όσες περίοδοι έχουν λήξει δεν εμφανίζονται.
  // Αν μια περίοδος έχει άλλες ώρες, βάλτε της δικά της open/close, αλλιώς ισχύουν τα hours.
  hours: { open: '08:00', close: '24:00' },
  schedule: [
    {
      from: '2026-12-19',
      to: '2027-01-10',
      days: 'daily',
      closed: ['2027-01-01'],
      label: {
        el: 'Γιορτές (19/12 – 10/01): καθημερινά, εκτός από 1η Ιανουαρίου (κλειστά)',
        en: 'Holidays (19 Dec – 10 Jan): every day except 1 January (closed)',
      },
    },
    {
      from: '2027-01-11',
      to: '2027-04-25',
      days: 'weekends',
      extra: ['2027-03-15', '2027-03-25'],
      label: {
        el: '11/01 – 25/04: Σάββατο και Κυριακή, και ανοιχτά Καθαρά Δευτέρα (15/03) και 25η Μαρτίου',
        en: '11 Jan – 25 Apr: Saturday and Sunday, plus Clean Monday (15 Mar) and 25 March',
      },
    },
    {
      from: '2027-04-26',
      to: '2027-05-02',
      days: 'daily',
      closed: ['2027-05-02'],
      label: {
        el: 'Κλειστά την Κυριακή του Πάσχα (02/05). Μεγάλη Εβδομάδα (26/04 – 01/05): καθημερινά',
        en: 'Closed on Easter Sunday (2 May). Holy Week (26 Apr – 1 May): every day',
      },
    },
    {
      from: '2027-05-03',
      // Κατά προσέγγιση («αρχές Οκτωβρίου»): βάλτε την ακριβή μέρα και προσθέστε το φθινοπωρινό ωράριο
      to: '2027-10-03',
      days: 'daily',
      label: {
        el: 'Από Δευτέρα του Πάσχα (03/05) έως αρχές Οκτωβρίου: καθημερινά',
        en: 'From Easter Monday (3 May) to early October: every day',
      },
    },
  ],
  // Επίσημα στοιχεία επιχείρησης (footer, πολιτική απορρήτου, σημείωση στο μενού). gemi: κενό = δεν εμφανίζεται
  legal: {
    name: { el: 'Σκουρφούντας Βασίλειος', en: 'Vasileios Skourfountas' },
    vat: '133077625',
    gemi: '',
  },
  foundingYear: '2014', // έτος έναρξης λειτουργίας (οικογενειακή επιχείρηση)
  // Αποστάσεις με αυτοκίνητο (ενότητα «Πώς θα έρθετε»)
  distances: [
    { place: { el: 'Αμαλιάδα', en: 'Amaliada' }, minutes: 10 },
    { place: { el: 'Γαστούνη', en: 'Gastouni' }, minutes: 15 },
    { place: { el: 'Πύργος', en: 'Pyrgos' }, minutes: 25 },
    { place: { el: 'Λιμάνι Κατακόλου', en: 'Katakolo cruise port' }, minutes: 40 },
    { place: { el: 'Αρχαία Ολυμπία', en: 'Ancient Olympia' }, minutes: 50 },
  ],
  coords: { lat: 37.7540303, lng: 21.3047691 },
  // Η καρτέλα μας στο Google Maps (μόνιμος σύνδεσμος με τον αριθμό της επιχείρησης: ανοίγει
  // την καρτέλα με κριτικές και ωράριο, όχι οδηγίες από κάποιο σημείο)
  mapsUrl: 'https://www.google.com/maps?cid=2371087819564715367',
  // Οδηγίες διαδρομής στο Google Maps (από τις συντεταγμένες)
  get directionsUrl() {
    return `https://www.google.com/maps/dir/?api=1&destination=${this.coords.lat},${this.coords.lng}`
  },
  // Σύνδεσμος «Ζητήστε κριτικές» από το Google Business Profile: ανοίγει κατευθείαν τα αστέρια
  reviewUrl: 'https://g.page/r/CWcNaTDPy-cgEBM/review',
  social: {
    facebook: 'https://www.facebook.com/portomarine2014/',
    instagram: 'https://www.instagram.com/porto_marine__/',
    google: 'https://www.google.com/maps?cid=2371087819564715367',
    tripadvisor:
      'https://www.tripadvisor.com/Restaurant_Review-g8115427-d10427494-Reviews-Porto_Marine-Palouki_Elis_Region_West_Greece.html',
  },
}
export default info