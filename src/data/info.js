// Κεντρικά στοιχεία του μαγαζιού: αλλάζουν εδώ και ενημερώνονται παντού
const info = {
  name: 'Porto Marine',
  // TODO: βάλε τα κινητά, π.χ. ['+30 694 000 0000', '+30 697 000 0000'].
  // Το πρώτο χρησιμοποιείται και στο κουμπί «Κάλεσέ μας» του navbar.
  phones: ['+30 2622021811', '+30 6984239854'],
  email: 'vasilhsscour@gmail.com', // TODO: π.χ. 'info@portomarine.gr'
  address: 'Παλούκι, Αμαλιάδας', // TODO: διεύθυνση, εμφανίζεται στην ενότητα Τοποθεσία
  hours: { open: '09:00', close: '23:30' }, // καθημερινά
  coords: { lat: 37.7540303, lng: 21.3047691 },
  social: {
    facebook: 'https://www.facebook.com/share/1FcqzQfSbz/',
    instagram: 'https://www.instagram.com/porto_marine__/',
    google: 'https://share.google/oB9eJ0uvtf0VoX8GO',
    tripadvisor: 'https://www.tripadvisor.com.gr/Restaurant_Review-g8115427-d10427494-Reviews-Porto_Marine-Palouki_Elis_Region_West_Greece.html', // TODO: το link της σελίδας σας στο TripAdvisor
  },
}
export default info