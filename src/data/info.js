// Κεντρικά στοιχεία του μαγαζιού: αλλάζουν εδώ και ενημερώνονται παντού
const info = {
  name: 'Porto Marine',
  // TODO: βάλε τα κινητά, π.χ. ['+30 694 000 0000', '+30 697 000 0000'].
  // Το πρώτο χρησιμοποιείται και στο κουμπί «Κάλεσέ μας» του navbar.
  phones: [],
  email: '', // TODO: π.χ. 'info@portomarine.gr'
  address: '', // TODO: οδός και αριθμός (αν υπάρχει), π.χ. 'Παραλία Παλουκίου'
  postalCode: '27200',
  hours: { open: '09:00', close: '23:30' }, // καθημερινά
  coords: { lat: 37.7540303, lng: 21.3047691 },
  mapsUrl: 'https://maps.app.goo.gl/WCZciHU7LP6ff4WL7',
  social: {
    facebook: 'https://www.facebook.com/share/1FcqzQfSbz/',
    instagram: 'https://www.instagram.com/porto_marine__/',
    google: 'https://share.google/oB9eJ0uvtf0VoX8GO',
    tripadvisor: '', // TODO: το link της σελίδας σας στο TripAdvisor
  },
}
export default info