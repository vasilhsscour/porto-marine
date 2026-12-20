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

    'about.title': 'Καλώς ήρθατε στο Porto Marine',
    'about.p1': 'Από το 2014, ως οικογενειακή επιχείρηση, στην παραλία του Παλουκιού, δίπλα στην Κουρούτα, έχουμε δημιουργήσει έναν χώρο όπου η ελληνική φιλοξενία συναντά τις γεύσεις της θάλασσας. Θα μας βρείτε μόλις 10 λεπτά από την Αμαλιάδα, 15 λεπτά από τη Γαστούνη και 25 λεπτά από τον Πύργο.',
    'about.p2': 'Με αγάπη για την καλή κουζίνα και σεβασμό στην ελληνική παράδοση, στο εστιατόριό μας θα βρείτε φρέσκα ψάρια και θαλασσινά, ψητά της ώρας, μακαρονάδες και ριζότο, σαλάτες και αγαπημένα ελληνικά ορεκτικά. Το καλοκαίρι λειτουργούν επίσης το σουβλατζίδικό μας και η παραλία μας, όπου σας περιμένουμε από το πρωί για καφέ δίπλα στο κύμα.',
    'about.p3': 'Ιδιαίτερη σημασία δίνουμε στην ποιότητα και την προέλευση των πρώτων υλών. Συνεργαζόμαστε με τοπικούς ψαράδες του Κόλπου του Χελωνίτη και το ελαιόλαδό μας προέρχεται από δικό μας τοπικό παραγωγό. Έτσι στηρίζουμε την τοπική παραγωγή και φέρνουμε στο τραπέζι σας τη φρεσκάδα της θάλασσάς μας.',
    'about.p4': 'Το Porto Marine είναι ένας χώρος για να χαλαρώσετε και να μοιραστείτε ένα όμορφο τραπέζι με την οικογένεια και τους φίλους σας, με ποιοτικό φαγητό και ζεστή εξυπηρέτηση.',
    'about.slogan': 'Porto Marine – Εκεί που η γεύση συναντά τη θάλασσα!',
    'about.imgAlt': 'Τραπέζια με λευκές καρέκλες και μπλε τραπεζομάντηλα στον κήπο του Porto Marine το βράδυ',

    'gallery.title': 'Τα πιάτα και ο χώρος μας',
    'gallery.zoom': 'Μεγέθυνση: {alt}',
    'gallery.dialog': 'Προβολή φωτογραφίας',
    'gallery.close': 'Κλείσιμο',

    'menu.title': 'Μενού – ψάρια, θαλασσινά και ψητά',
    'menuPage.intro': 'Φρέσκα ψάρια, θαλασσινά, ψητά, ζυμαρικά και ριζότο, σαλάτες και παραδοσιακά ορεκτικά, δίπλα στη θάλασσα στο Παλούκι Αμαλιάδας.',
    'highlights.intro': 'Από φρέσκο ψάρι και θαλασσινά μέχρι ψητά και ζυμαρικά. Δείτε όλο το μενού με τις τιμές.',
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

    'mobile.label': 'Γρήγορη επικοινωνία',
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

    'about.title': 'Welcome to Porto Marine',
    'about.p1': 'Since 2014, as a family business on the beach of Palouki, next to Kourouta, we have created a place where Greek hospitality meets the flavours of the sea. We are just 10 minutes from Amaliada, 15 minutes from Gastouni and 25 minutes from Pyrgos.',
    'about.p2': 'With a love for good food and respect for Greek tradition, our restaurant serves fresh fish and seafood, grilled dishes, pasta and risotto, salads and favourite Greek starters. In summer our souvlaki grill and our beach are open too, where we welcome you from the morning for coffee by the waves.',
    'about.p3': 'We care about the quality and origin of our ingredients. We work with local fishermen from the Gulf of Chelonitis, and our olive oil comes from our own local producer. This way we support local production and bring the freshness of our sea to your table.',
    'about.p4': 'Porto Marine is a place to relax and share a good table with family and friends, with quality food and warm service.',
    'about.slogan': 'Porto Marine – Where flavour meets the sea!',
    'about.imgAlt': 'Tables with white chairs and blue tablecloths in the Porto Marine garden at night',

    'gallery.title': 'Our dishes and our place',
    'gallery.zoom': 'Enlarge: {alt}',
    'gallery.dialog': 'Photo viewer',
    'gallery.close': 'Close',

    'menu.title': 'Menu – fish, seafood and grills',
    'menuPage.intro': 'Fresh fish, seafood, grills, pasta and risotto, salads and traditional starters, by the sea in Palouki, Amaliada.',
    'highlights.intro': 'From fresh fish and seafood to grills and pasta. See the full menu with prices.',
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

    'mobile.label': 'Quick contact',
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