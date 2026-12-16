// Κεντρικά στοιχεία του μαγαζιού: αλλάζουν εδώ και ενημερώνονται παντού
const info = {
  name: 'Porto Marine',
  // Το πρώτο τηλέφωνο χρησιμοποιείται και στο κουμπί «Κάλεσέ μας» του navbar.
  phones: ['+30 26220 21811', '+30 698 423 9854'],
  email: 'skourfvas@outlook.com',
  address: { el: 'Παλουκίου', en: 'Paloukiou' }, // οδός (δεν έχει αριθμό στο TripAdvisor)
  postalCode: '27200',
  hours: { open: '08:00', close: '24:00' }, // καθημερινά
  coords: { lat: 37.7540303, lng: 21.3047691 },
  mapsUrl: 'https://maps.app.goo.gl/WCZciHU7LP6ff4WL7',
  social: {
    facebook: 'https://www.facebook.com/share/1FcqzQfSbz/',
    instagram: 'https://www.instagram.com/porto_marine__/',
    google: 'https://share.google/oB9eJ0uvtf0VoX8GO',
    tripadvisor:
      'https://www.tripadvisor.com/Restaurant_Review-g8115427-d10427494-Reviews-Porto_Marine-Palouki_Elis_Region_West_Greece.html',
  },
}
export default info