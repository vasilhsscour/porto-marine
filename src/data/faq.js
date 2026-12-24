// Συχνές ερωτήσεις. Εμφανίζονται στη σελίδα (ενότητα «Συχνές ερωτήσεις») και μπαίνουν
// και στο structured data (FAQPage), που διαβάζουν η Google και τα AI (ChatGPT, Gemini κ.λπ.).
// Γράψτε απαντήσεις σε απλές, πλήρεις προτάσεις: έτσι τις παραθέτουν αυτούσιες τα AI.
// ΠΡΟΣΟΧΗ: οι χρόνοι διαδρομής είναι κατά προσέγγιση. Διορθώστε τους αν χρειάζεται.
import info from './info.js'
import menu from './menu.json' with { type: 'json' }

const [phone1, phone2] = info.phones

// Εύρος τιμών μιας κατηγορίας του μενού, π.χ. «9,50 € – 16,00 €» (υπολογίζεται από το menu.json).
// Πιάτα με "perKilo": true (π.χ. παϊδάκια ανά κιλό) δεν μετράνε, για να μη φαίνεται η μερίδα ακριβότερη απ' ό,τι είναι.
function range(id, lang) {
  const cat = menu.categories.find((c) => c.id === id)
  const prices = cat.items.filter((i) => !i.perKilo).flatMap((i) => [].concat(i.price ?? []))
  const euro = new Intl.NumberFormat(lang === 'el' ? 'el-GR' : 'en-IE', { style: 'currency', currency: 'EUR' })
  return `${euro.format(Math.min(...prices))} – ${euro.format(Math.max(...prices))}`
}

const phones = (sep) => [phone1, phone2].filter(Boolean).join(sep)

// hours: true σημαίνει ότι κάτω από την απάντηση εμφανίζεται και το εποχικό ωράριο
const faq = {
  el: [
    {
      q: 'Πού βρίσκεται το Porto Marine;',
      a: 'Το Porto Marine βρίσκεται στο Παλούκι Αμαλιάδας, στην Ηλεία, δίπλα στη θάλασσα και κοντά στην παραλία της Κουρούτας. Είμαστε περίπου 10 λεπτά με το αυτοκίνητο από την Αμαλιάδα, 15 λεπτά από τη Γαστούνη και 25 λεπτά από τον Πύργο.',
    },
    {
      q: 'Είστε ανοιχτά τον χειμώνα;',
      a: 'Ναι. Το ωράριό μας είναι εποχικό: τις γιορτές (εκτός από την 1η Ιανουαρίου), τη Μεγάλη Εβδομάδα και από τη Δευτέρα του Πάσχα έως τις αρχές Οκτωβρίου είμαστε ανοιχτά καθημερινά, ενώ τον χειμώνα ανοίγουμε τα Σαββατοκύριακα. Την Κυριακή του Πάσχα είμαστε κλειστά.',
      hours: true,
    },
    {
      q: 'Τι φαγητό σερβίρετε;',
      a: 'Είμαστε ψαροταβέρνα: φρέσκα ψάρια (τιμή ανά κιλό), θαλασσινά όπως χταπόδι, καλαμαράκια, γαρίδες και μύδια, γαριδομακαρονάδα και κριθαρότο θαλασσινών. Έχουμε επίσης ψητά κρεατικά, σαλάτες και σπιτικά ορεκτικά που φτιάχνουμε εμείς: κολοκυθοκεφτέδες, τυροπιτάκια, φλογέρες και αλοιφές. Προτιμάμε τοπικά προϊόντα: τυριά όπως η φέτα και το ταλαγάνι είναι από προμηθευτές της Ηλείας, και το ελαιόλαδό μας είναι από δικό μας τοπικό παραγωγό.',
    },
    {
      q: 'Πόσο κοστίζει το φαγητό;',
      a: `Ενδεικτικά: σαλάτες ${range('salades', 'el')}, θαλασσινά ${range('thalassina', 'el')}, κρεατικά ${range('kreatika', 'el')}, ζυμαρικά και ριζότο ${range('pasta', 'el')}. Τα φρέσκα ψάρια τιμολογούνται ανά κιλό (${range('psaria', 'el')}). Όλες οι τιμές είναι στη σελίδα του μενού.`,
    },
    {
      q: 'Έρχομαι από το Κατάκολο ή την Αρχαία Ολυμπία. Πόσο απέχετε;',
      a: 'Είμαστε 10 λεπτά από την Αμαλιάδα, 15 λεπτά από τη Γαστούνη και 25 λεπτά από τον Πύργο. Από το λιμάνι του Κατακόλου είμαστε περίπου 40 λεπτά με το αυτοκίνητο ή ταξί, και από την Αρχαία Ολυμπία περίπου 50 λεπτά. Είμαστε κοντά στην παραλία της Κουρούτας, οπότε μπορείτε να συνδυάσετε θάλασσα και φαγητό με θέα το κύμα.',
    },
    {
      q: 'Έχετε beach bar και καφέ στην παραλία;',
      a: 'Ναι. Το καλοκαίρι λειτουργεί η παραλία μας, με ξαπλώστρες και ομπρέλες, όπου σας περιμένουμε από το πρωί για καφέ και δροσιστικά δίπλα στο κύμα, καθώς και το σουβλατζίδικό μας. Το εστιατόριο είναι ανοιχτό και τον χειμώνα, σύμφωνα με το ωράριο.',
    },
    {
      q: 'Υπάρχει πάρκινγκ;',
      a: 'Ναι, υπάρχει χώρος στάθμευσης για τους πελάτες μας.',
    },
    {
      q: 'Δέχεστε κάρτες;',
      a: 'Ναι. Δεχόμαστε χρεωστικές και πιστωτικές κάρτες (Visa, Mastercard κ.ά.), ανέπαφες πληρωμές, Apple Pay και Google Pay, καθώς και μετρητά.',
    },
    {
      q: 'Έχετε παιδικό μενού;',
      a: `Ναι, έχουμε παιδικό μενού με κεφτεδάκια, κοτομπουκιές, ψαροκροκέτες και μακαρόνια (${range('paidiko', 'el')}).`,
    },
    {
      q: 'Πώς μπορώ να κάνω κράτηση ή να επικοινωνήσω μαζί σας;',
      a: `Καλέστε μας στο ${phones(' ή στο ')}${info.email ? `, ή στείλτε email στο ${info.email}` : ''}.`,
    },
    {
      q: 'Τι γίνεται αν έχω αλλεργία ή δυσανεξία;',
      a: 'Ενημερώστε μας πριν παραγγείλετε. Στην κουζίνα μας χρησιμοποιούμε, μεταξύ άλλων, ψάρια, οστρακοειδή και μαλάκια, γλουτένη, γάλα, αυγά, σουσάμι και μουστάρδα, και δεν μπορούμε να αποκλείσουμε ίχνη τους σε άλλα πιάτα.',
    },
  ],
  en: [
    {
      q: 'Where is Porto Marine?',
      a: 'Porto Marine is in Palouki, Amaliada, in the Ilia (Elis) region of Greece, right by the sea and close to Kourouta beach. We are about 10 minutes by car from Amaliada, 15 minutes from Gastouni and 25 minutes from Pyrgos.',
    },
    {
      q: 'Are you open in winter?',
      a: 'Yes. Our opening hours are seasonal: we are open every day over the holidays (except 1 January), during Orthodox Holy Week and from Easter Monday to early October, and at weekends during the winter. We are closed on Easter Sunday.',
      hours: true,
    },
    {
      q: 'What kind of food do you serve?',
      a: 'We are a seafood taverna: fresh fish (priced per kilo), seafood such as octopus, calamari, shrimp and mussels, shrimp pasta and seafood orzotto. We also serve grilled meat, salads and homemade starters: zucchini fritters, mini cheese pies, ham & cheese rolls and dips. We prefer local products: cheeses such as feta and talagani come from suppliers here in Ilia, and our olive oil comes from our own local producer.',
    },
    {
      q: 'How much does a meal cost?',
      a: `As a guide: salads ${range('salades', 'en')}, seafood ${range('thalassina', 'en')}, meat ${range('kreatika', 'en')}, pasta and risotto ${range('pasta', 'en')}. Fresh fish is priced per kilo (${range('psaria', 'en')}). All prices are on the menu page.`,
    },
    {
      q: 'I’m visiting from Katakolo port or Ancient Olympia. How far are you?',
      a: 'We are 10 minutes from Amaliada, 15 minutes from Gastouni and 25 minutes from Pyrgos, about 40 minutes by car or taxi from Katakolo cruise port and about 50 minutes from Ancient Olympia. We are close to Kourouta beach, so you can combine a swim with a seafood lunch by the sea.',
    },
    {
      q: 'Do you have a beach bar and coffee on the beach?',
      a: 'Yes. In summer our beach is open, with sunbeds and umbrellas, where we serve coffee and refreshments from the morning, right by the waves, and our souvlaki grill is open too. The fish taverna itself is also open in winter, according to our opening hours.',
    },
    {
      q: 'Is there parking?',
      a: 'Yes, there is parking for our guests.',
    },
    {
      q: 'Do you accept cards?',
      a: 'Yes. We accept debit and credit cards (Visa, Mastercard and others), contactless payments, Apple Pay and Google Pay, as well as cash.',
    },
    {
      q: 'Do you have a kids’ menu?',
      a: `Yes, we have a kids’ menu with meatballs, chicken nuggets, fish croquettes and pasta (${range('paidiko', 'en')}).`,
    },
    {
      q: 'How can I book a table or contact you?',
      a: `Call us on ${phones(' or ')}${info.email ? `, or email ${info.email}` : ''}.`,
    },
    {
      q: 'What if I have an allergy or intolerance?',
      a: 'Please tell us before ordering. Our kitchen uses, among other things, fish, shellfish and molluscs, gluten, milk, eggs, sesame and mustard, and we cannot rule out traces of them in other dishes.',
    },
  ],
}

export default faq
