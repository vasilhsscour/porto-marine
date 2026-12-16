// Όλα τα κείμενα της σελίδας, ανά γλώσσα. Τα {όνομα} αντικαθίστανται από παραμέτρους.
const translations = {
  el: {
    'meta.title': 'Porto Marine | Παραθαλάσσιο εστιατόριο',
    'meta.description': 'Φρέσκο ψάρι και θαλασσινά δίπλα στη θάλασσα. Δείτε το μενού, το ωράριο και την τοποθεσία του Porto Marine.',

    'nav.about': 'Σχετικά',
    'nav.gallery': 'Φωτογραφίες',
    'nav.menu': 'Μενού',
    'nav.location': 'Τοποθεσία',
    'nav.contact': 'Επικοινωνία',
    'nav.call': 'Κάλεσέ μας',
    'nav.openMenu': 'Άνοιγμα μενού πλοήγησης',
    'nav.language': 'Γλώσσα',

    'hero.cta': 'Δες το μενού',
    'hero.label': 'Φωτογραφίες του Porto Marine',
    'hero.roleDescription': 'καρουζέλ',
    'hero.prev': 'Προηγούμενη φωτογραφία',
    'hero.next': 'Επόμενη φωτογραφία',
    'hero.goto': 'Φωτογραφία {n} από {total}',

    'about.title': 'Γεύσεις από τη θάλασσα',
    'about.p1': 'Το Porto Marine βρίσκεται δίπλα στη θάλασσα. Εδώ θα γράψετε δύο-τρεις προτάσεις για την ιστορία του μαγαζιού και την κουζίνα σας.',
    'about.p2': 'Πείτε ποια πιάτα ξεχωρίζουν, από πού προέρχονται οι πρώτες ύλες και τι θα βρει ο επισκέπτης στο τραπέζι του.',
    'about.imgAlt': 'Τραπέζια με λευκές καρέκλες και μπλε τραπεζομάντηλα στον κήπο του Porto Marine το βράδυ',

    'gallery.title': 'Τα πιάτα και ο χώρος μας',
    'gallery.zoom': 'Μεγέθυνση: {alt}',
    'gallery.dialog': 'Προβολή φωτογραφίας',
    'gallery.close': 'Κλείσιμο',

    'menu.title': 'Μενού',
    'menu.tabs': 'Κατηγορίες μενού',
    'menu.localTitle': 'Τοπικά προϊόντα',
    'menu.local': 'Τα προϊόντα μας είναι τοπικά, και το ελαιόλαδο που χρησιμοποιούμε προέρχεται από τον δικό μας τοπικό παραγωγό.',
    'menu.allergyTitle': 'Αλλεργίες και δυσανεξίες',
    'menu.allergy': 'Αν εσείς ή κάποιος από την παρέα σας έχετε αλλεργία ή δυσανεξία, ενημερώστε μας πριν παραγγείλετε. Στην κουζίνα μας χρησιμοποιούμε, μεταξύ άλλων, ψάρια, οστρακοειδή και μαλάκια, γλουτένη, γάλα, αυγά και σουσάμι. Δεν μπορούμε να αποκλείσουμε την παρουσία ιχνών τους και σε άλλα πιάτα.',

    'location.title': 'Πού θα μας βρείτε',
    'location.hours': 'Καθημερινά από τις {open} έως τις {close}.',
    'location.directions': 'Οδηγίες διαδρομής',
    'location.mapTitle': 'Χάρτης με την τοποθεσία του Porto Marine',

    'video.title': 'Ζήστε την εμπειρία',
    'video.fallback': 'Ο browser σας δεν υποστηρίζει αναπαραγωγή βίντεο.',

    'footer.tagline': 'Φρέσκο ψάρι και θαλασσινά δίπλα στη θάλασσα.',
    'footer.hours': 'Ωράριο',
    'footer.daily': 'Καθημερινά',
    'footer.contact': 'Επικοινωνία',
    'footer.findUs': 'Βρείτε μας',
    'footer.rights': 'Με επιφύλαξη παντός δικαιώματος.',
  },

  en: {
    'meta.title': 'Porto Marine | Seaside restaurant',
    'meta.description': 'Fresh fish and seafood by the sea. See the menu, opening hours and location of Porto Marine.',

    'nav.about': 'About',
    'nav.gallery': 'Photos',
    'nav.menu': 'Menu',
    'nav.location': 'Location',
    'nav.contact': 'Contact',
    'nav.call': 'Call us',
    'nav.openMenu': 'Open navigation menu',
    'nav.language': 'Language',

    'hero.cta': 'View the menu',
    'hero.label': 'Photos of Porto Marine',
    'hero.roleDescription': 'carousel',
    'hero.prev': 'Previous photo',
    'hero.next': 'Next photo',
    'hero.goto': 'Photo {n} of {total}',

    'about.title': 'Flavours from the sea',
    'about.p1': 'Porto Marine sits right by the sea. Here you will write two or three sentences about the story of the place and your cuisine.',
    'about.p2': 'Tell guests which dishes stand out, where the ingredients come from and what they can expect at the table.',
    'about.imgAlt': 'Tables with white chairs and blue tablecloths in the Porto Marine garden at night',

    'gallery.title': 'Our dishes and our place',
    'gallery.zoom': 'Enlarge: {alt}',
    'gallery.dialog': 'Photo viewer',
    'gallery.close': 'Close',

    'menu.title': 'Menu',
    'menu.tabs': 'Menu categories',
    'menu.localTitle': 'Local products',
    'menu.local': 'Our products are local, and the olive oil we use comes from our own local producer.',
    'menu.allergyTitle': 'Allergies and intolerances',
    'menu.allergy': 'If you or anyone in your party has an allergy or intolerance, please tell us before ordering. Our kitchen uses, among other things, fish, shellfish and molluscs, gluten, milk, eggs and sesame. We cannot rule out traces of them in other dishes.',

    'location.title': 'Find us',
    'location.hours': 'Every day from {open} to {close}.',
    'location.directions': 'Get directions',
    'location.mapTitle': 'Map showing the location of Porto Marine',

    'video.title': 'Live the experience',
    'video.fallback': 'Your browser does not support video playback.',

    'footer.tagline': 'Fresh fish and seafood by the sea.',
    'footer.hours': 'Opening hours',
    'footer.daily': 'Every day',
    'footer.contact': 'Contact',
    'footer.findUs': 'Find us',
    'footer.rights': 'All rights reserved.',
  },
}

export default translations