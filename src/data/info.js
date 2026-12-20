// Κεντρικά στοιχεία του μαγαζιού: αλλάζουν εδώ και ενημερώνονται παντού
const info = {
  name: 'Porto Marine',
  // Το πρώτο τηλέφωνο χρησιμοποιείται και στο κουμπί «Κάλεσέ μας» του navbar.
  phones: ['+30 26220 21811', '+30 698 423 9854'],
  email: 'info@portomarine.gr',
  address: { el: 'Παλουκίου', en: 'Paloukiou' }, // οδός (δεν έχει αριθμό στο TripAdvisor)
  postalCode: '27200',
  // Ωράριο ανά περίοδο (εποχικό). Ημερομηνίες: ΕΕΕΕ-ΜΜ-ΗΗ, και το from και το to μετράνε.
  // days: 'daily' (καθημερινά) ή 'weekends' (Σάββατο και Κυριακή).
  // Χωρίς to: ισχύει χωρίς ημερομηνία λήξης. Όσες περίοδοι έχουν λήξει δεν εμφανίζονται.
  // Αν μια περίοδος έχει άλλες ώρες, βάλτε της δικά της open/close, αλλιώς ισχύουν τα hours.
  hours: { open: '08:00', close: '24:00' },
  schedule: [
    {
      from: '2026-12-19',
      to: '2027-01-10',
      days: 'daily',
      label: { el: 'Γιορτές (19/12 – 10/01): καθημερινά', en: 'Holidays (19 Dec – 10 Jan): every day' },
    },
    {
      from: '2027-01-11',
      to: '2027-05-01',
      days: 'weekends',
      label: { el: '11/01 – 01/05: Σάββατο και Κυριακή', en: '11 Jan – 1 May: Saturday and Sunday' },
    },
    {
      from: '2027-05-02',
      days: 'daily',
      label: { el: 'Από το Πάσχα (02/05): καθημερινά', en: 'From Easter (2 May): every day' },
    },
  ],
  foundingYear: '2014', // έτος έναρξης λειτουργίας (οικογενειακή επιχείρηση)
  coords: { lat: 37.7540303, lng: 21.3047691 },
  // Το προφίλ μας στο Google Maps (αναζήτηση με το όνομα, ώστε να ανοίγει η επιχείρηση και όχι οδηγίες από κάποιο σημείο)
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Porto%20Marine%2C%20Palouki%2C%20Amaliada',
  // Οδηγίες διαδρομής στο Google Maps (από τις συντεταγμένες)
  get directionsUrl() {
    return `https://www.google.com/maps/dir/?api=1&destination=${this.coords.lat},${this.coords.lng}`
  },
  social: {
    facebook: 'https://www.facebook.com/portomarine2014/',
    instagram: 'https://www.instagram.com/porto_marine__/',
    google: 'https://www.google.com/maps/search/?api=1&query=Porto%20Marine%2C%20Palouki%2C%20Amaliada',
    tripadvisor:
      'https://www.tripadvisor.com/Restaurant_Review-g8115427-d10427494-Reviews-Porto_Marine-Palouki_Elis_Region_West_Greece.html',
  },
}
export default info