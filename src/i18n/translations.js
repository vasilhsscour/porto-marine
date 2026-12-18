// Όλα τα κείμενα της σελίδας, ανά γλώσσα. Τα {όνομα} αντικαθίστανται από παραμέτρους.
// (Τίτλος και περιγραφή για το Google: στο src/seo.js)
const translations = {
  el: {
    'nav.about': 'Σχετικά',
    'nav.gallery': 'Φωτογραφίες',
    'nav.menu': 'Μενού',
    'nav.location': 'Τοποθεσία',
    'nav.contact': 'Επικοινωνία',
    'nav.call': 'Καλέστε μας',
    'nav.openMenu': 'Άνοιγμα μενού πλοήγησης',
    'nav.language': 'Γλώσσα',

    'area.line': '272 00 Παλούκι Αμαλιάδας, Ηλεία',

    'hero.tagline': 'Ψαροταβέρνα και εστιατόριο δίπλα στη θάλασσα · Παλούκι Αμαλιάδας, Ηλεία',
    'hero.cta': 'Δείτε το μενού',
    'hero.label': 'Φωτογραφίες του Porto Marine',
    'hero.roleDescription': 'καρουζέλ',
    'hero.prev': 'Προηγούμενη φωτογραφία',
    'hero.next': 'Επόμενη φωτογραφία',
    'hero.goto': 'Φωτογραφία {n} από {total}',

    'about.title': 'Φρέσκο ψάρι δίπλα στη θάλασσα, στο Παλούκι',
    'about.p1': 'Το Porto Marine είναι ψαροταβέρνα και εστιατόριο στο Παλούκι Αμαλιάδας, δίπλα στη θάλασσα και κοντά στην παραλία της Κουρούτας. Στον κατάλογό μας θα βρείτε φρέσκα ψάρια (ανά κιλό), θαλασσινά, ψητά στη σχάρα, μακαρονάδες και ριζότο, σαλάτες και παραδοσιακά ορεκτικά.',
    'about.p2': 'Δουλεύουμε με τοπικά προϊόντα και με ελαιόλαδο από δικό μας τοπικό παραγωγό. Σας περιμένουμε για μεσημεριανό ή βραδινό δίπλα στη θάλασσα. Το ωράριό μας είναι εποχικό: δείτε το παρακάτω.',
    'about.imgAlt': 'Τραπέζια με λευκές καρέκλες και μπλε τραπεζομάντηλα στον κήπο του Porto Marine το βράδυ',

    'gallery.title': 'Τα πιάτα και ο χώρος μας',
    'gallery.zoom': 'Μεγέθυνση: {alt}',
    'gallery.dialog': 'Προβολή φωτογραφίας',
    'gallery.close': 'Κλείσιμο',

    'menu.title': 'Μενού – ψάρια, θαλασσινά και ψητά',
    'menuPage.intro': 'Φρέσκα ψάρια, θαλασσινά, ψητά, ζυμαρικά και ριζότο, σαλάτες και παραδοσιακά ορεκτικά, δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας.',
    'highlights.intro': 'Μερικά από τα πιάτα που ξεχωρίζουν. Δείτε όλο το μενού με τις τιμές.',
    'highlights.category': 'Κατηγορία',
    'highlights.from': 'από {price}',
    'highlights.perKilo': '/ κιλό',
    'highlights.see': 'Στο μενού',
    'highlights.all': 'Δείτε όλο το μενού',
    'menu.tabs': 'Κατηγορίες μενού',
    'menu.localTitle': 'Τοπικά προϊόντα',
    'menu.local': 'Τα προϊόντα μας είναι τοπικά, και το ελαιόλαδο που χρησιμοποιούμε προέρχεται από τον δικό μας τοπικό παραγωγό.',
    'menu.allergyTitle': 'Αλλεργίες και δυσανεξίες',
    'menu.allergy': 'Αν εσείς ή κάποιος από την παρέα σας έχετε αλλεργία ή δυσανεξία, ενημερώστε μας πριν παραγγείλετε. Στην κουζίνα μας χρησιμοποιούμε, μεταξύ άλλων, ψάρια, οστρακοειδή και μαλάκια, γλουτένη, γάλα, αυγά και σουσάμι. Δεν μπορούμε να αποκλείσουμε την παρουσία ιχνών τους και σε άλλα πιάτα.',

    'location.title': 'Πού θα μας βρείτε στο Παλούκι',
    'location.near': 'Βρισκόμαστε στο Παλούκι, δίπλα στη θάλασσα και κοντά στην παραλία της Κουρούτας, λίγα λεπτά από την Αμαλιάδα, τη Γαστούνη και τον Πύργο.',
    'location.hours': 'Ωράριο',
    'location.directions': 'Οδηγίες διαδρομής',
    'location.mapTitle': 'Χάρτης με την τοποθεσία του Porto Marine στο Παλούκι Αμαλιάδας',

    'status.open': 'Ανοιχτά τώρα · έως τις {time}',
    'status.opensToday': 'Κλειστά τώρα · ανοίγουμε σήμερα στις {time}',
    'status.opensTomorrow': 'Κλειστά τώρα · ανοίγουμε αύριο στις {time}',
    'status.opensOn': 'Κλειστά τώρα · ανοίγουμε {day} στις {time}',

    'reviews.title': 'Οι κριτικές σας',
    'reviews.text': 'Διαβάστε τι γράφουν όσοι μας επισκέφθηκαν. Αν σας άρεσε η εμπειρία, μια κριτική σας βοηθά κι άλλους να μας βρουν.',
    'reviews.tripadvisor': 'Κριτικές στο TripAdvisor',
    'reviews.google': 'Κριτικές στο Google',
    'reviews.write': 'Διαβάστε ή γράψτε κριτική',

    'mobile.call': 'Κλήση',
    'mobile.directions': 'Οδηγίες',
    'footer.allHours': 'Όλο το ωράριο',
    'menu.scrollHint': 'Σύρετε για περισσότερες κατηγορίες',

    'faq.title': 'Συχνές ερωτήσεις',

    'footer.tagline': 'Ψαροταβέρνα και εστιατόριο δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας.',
    'footer.hours': 'Ωράριο',
    'footer.contact': 'Επικοινωνία',
    'footer.findUs': 'Βρείτε μας',
    'footer.rights': 'Με επιφύλαξη παντός δικαιώματος.',
    'footer.home': 'Αρχική σελίδα',

    'notFound.title': 'Η σελίδα δεν βρέθηκε',
    'notFound.text': 'Η σελίδα που ψάχνετε δεν υπάρχει ή έχει μετακινηθεί. Από την αρχική θα βρείτε το μενού, το ωράριο και πώς θα έρθετε.',
    'notFound.home': 'Στην αρχική σελίδα',

    'privacy.link': 'Πολιτική απορρήτου',
    'privacy.href': '/privacy/',
  },

  en: {
    'nav.about': 'About',
    'nav.gallery': 'Photos',
    'nav.menu': 'Menu',
    'nav.location': 'Location',
    'nav.contact': 'Contact',
    'nav.call': 'Call us',
    'nav.openMenu': 'Open navigation menu',
    'nav.language': 'Language',

    'area.line': 'Palouki, Amaliada 272 00, Ilia',

    'hero.tagline': 'Seafood taverna and restaurant by the sea · Palouki, Amaliada, Ilia',
    'hero.cta': 'View the menu',
    'hero.label': 'Photos of Porto Marine',
    'hero.roleDescription': 'carousel',
    'hero.prev': 'Previous photo',
    'hero.next': 'Next photo',
    'hero.goto': 'Photo {n} of {total}',

    'about.title': 'Fresh fish by the sea, in Palouki',
    'about.p1': 'Porto Marine is a seafood taverna and restaurant in Palouki, Amaliada, right by the sea and close to Kourouta beach. Our menu includes fresh fish (priced per kilo), seafood, grilled dishes, pasta and risotto, salads and traditional starters.',
    'about.p2': 'We work with local products and olive oil from our own local producer. Join us for lunch or dinner by the sea. Our opening hours are seasonal: see them below.',
    'about.imgAlt': 'Tables with white chairs and blue tablecloths in the Porto Marine garden at night',

    'gallery.title': 'Our dishes and our place',
    'gallery.zoom': 'Enlarge: {alt}',
    'gallery.dialog': 'Photo viewer',
    'gallery.close': 'Close',

    'menu.title': 'Menu – fish, seafood and grills',
    'menuPage.intro': 'Fresh fish, seafood, grills, pasta and risotto, salads and traditional starters, by the sea in Palouki, Amaliada.',
    'highlights.intro': 'A few of our standout dishes. See the full menu with prices.',
    'highlights.category': 'Category',
    'highlights.from': 'from {price}',
    'highlights.perKilo': 'per kg',
    'highlights.see': 'See on the menu',
    'highlights.all': 'See the full menu',
    'menu.tabs': 'Menu categories',
    'menu.localTitle': 'Local products',
    'menu.local': 'Our products are local, and the olive oil we use comes from our own local producer.',
    'menu.allergyTitle': 'Allergies and intolerances',
    'menu.allergy': 'If you or anyone in your party has an allergy or intolerance, please tell us before ordering. Our kitchen uses, among other things, fish, shellfish and molluscs, gluten, milk, eggs and sesame. We cannot rule out traces of them in other dishes.',

    'location.title': 'Find us in Palouki',
    'location.near': 'We are in Palouki, by the sea and close to Kourouta beach, a short drive from Amaliada, Gastouni and Pyrgos.',
    'location.hours': 'Opening hours',
    'location.directions': 'Get directions',
    'location.mapTitle': 'Map showing the location of Porto Marine in Palouki, Amaliada',

    'status.open': 'Open now · until {time}',
    'status.opensToday': 'Closed now · opening today at {time}',
    'status.opensTomorrow': 'Closed now · opening tomorrow at {time}',
    'status.opensOn': 'Closed now · opening {day} at {time}',

    'reviews.title': 'Your reviews',
    'reviews.text': 'Read what our guests say about us. If you enjoyed your visit, a review helps others find us too.',
    'reviews.tripadvisor': 'Reviews on TripAdvisor',
    'reviews.google': 'Reviews on Google',
    'reviews.write': 'Read or write a review',

    'mobile.call': 'Call',
    'mobile.directions': 'Directions',
    'footer.allHours': 'Full opening hours',
    'menu.scrollHint': 'Swipe for more categories',

    'faq.title': 'Frequently asked questions',

    'footer.tagline': 'Seafood taverna and restaurant by the sea in Palouki, Amaliada.',
    'footer.hours': 'Opening hours',
    'footer.contact': 'Contact',
    'footer.findUs': 'Find us',
    'footer.rights': 'All rights reserved.',
    'footer.home': 'Home page',

    'notFound.title': 'Page not found',
    'notFound.text': 'The page you are looking for does not exist or has moved. On the home page you will find our menu, opening hours and directions.',
    'notFound.home': 'Go to the home page',

    'privacy.link': 'Privacy policy',
    'privacy.href': '/en/privacy/',
  },
}

export default translations