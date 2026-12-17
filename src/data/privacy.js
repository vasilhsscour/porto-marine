// Κείμενο της Πολιτικής Απορρήτου (/privacy/ και /en/privacy/).
// Αν αλλάξετε κάτι στη σελίδα (π.χ. προσθέσετε φόρμα κρατήσεων ή στατιστικά επισκεψιμότητας),
// ενημερώστε και αυτό το κείμενο και την ημερομηνία updated.
import info from './info.js'

const contact = (lang) =>
  [
    `${info.name}, ${info.address[lang]}, ${lang === 'el' ? '272 00 Παλούκι Αμαλιάδας, Ηλεία' : 'Palouki, Amaliada 272 00, Ilia, Greece'}`,
    `${lang === 'el' ? 'Τηλέφωνο' : 'Phone'}: ${info.phones.join(', ')}`,
    `Email: ${info.email}`,
  ]

const privacy = {
  el: {
    title: 'Πολιτική απορρήτου',
    updated: 'Τελευταία ενημέρωση: 17 Δεκεμβρίου 2026',
    intro:
      'Σεβόμαστε την ιδιωτικότητά σας. Εδώ εξηγούμε ποια προσωπικά δεδομένα επεξεργάζεται αυτή η ιστοσελίδα, γιατί, και ποια δικαιώματα έχετε σύμφωνα με τον Γενικό Κανονισμό Προστασίας Δεδομένων (ΕΕ) 2016/679 (GDPR) και την ελληνική νομοθεσία.',
    sections: [
      {
        title: 'Υπεύθυνος επεξεργασίας',
        lines: contact('el'),
      },
      {
        title: 'Τι δεδομένα συλλέγουμε',
        text: [
          'Η ιστοσελίδα μας είναι ενημερωτική. Δεν έχει φόρμες, δεν απαιτεί εγγραφή, και δεν χρησιμοποιεί δικά μας cookies ούτε εργαλεία στατιστικών ή διαφήμισης.',
          'Αν επικοινωνήσετε μαζί μας με τηλέφωνο ή email, χρησιμοποιούμε το όνομα, το τηλέφωνο, το email και ό,τι άλλο μας πείτε μόνο για να σας απαντήσουμε ή για να εξυπηρετήσουμε την κράτησή σας.',
        ],
      },
      {
        title: 'Φιλοξενία της ιστοσελίδας',
        text: [
          'Η ιστοσελίδα φιλοξενείται στην υπηρεσία Netlify. Όπως κάθε διακομιστής, ο Netlify καταγράφει αυτόματα τεχνικά στοιχεία της επίσκεψης (π.χ. διεύθυνση IP, τύπο browser, ώρα), για να λειτουργεί και να προστατεύεται η σελίδα.',
        ],
      },
      {
        title: 'Υπηρεσίες τρίτων',
        text: [
          'Google Fonts: οι γραμματοσειρές της σελίδας φορτώνονται από διακομιστές της Google, που λαμβάνουν τη διεύθυνση IP σας.',
          'Google Maps: ο χάρτης στην ενότητα «Τοποθεσία» φορτώνεται από την Google, που μπορεί να λάβει τη διεύθυνση IP σας και να χρησιμοποιήσει cookies σύμφωνα με τη δική της πολιτική.',
          'Οι σύνδεσμοι προς Facebook, Instagram, TripAdvisor και Google ανοίγουν τις σελίδες αυτών των υπηρεσιών, που εφαρμόζουν τις δικές τους πολιτικές απορρήτου.',
          'Η Google και η Netlify μπορεί να επεξεργάζονται δεδομένα και εκτός Ευρωπαϊκής Ένωσης, με τις εγγυήσεις που προβλέπει ο GDPR (π.χ. τυποποιημένες συμβατικές ρήτρες).',
        ],
        links: [
          { label: 'Πολιτική απορρήτου Google', href: 'https://policies.google.com/privacy?hl=el' },
          { label: 'Πολιτική απορρήτου Netlify', href: 'https://www.netlify.com/privacy/' },
        ],
      },
      {
        title: 'Νομική βάση και διάρκεια',
        text: [
          'Επεξεργαζόμαστε τα στοιχεία επικοινωνίας σας για να απαντήσουμε στο αίτημά σας ή για την κράτησή σας (άρθρο 6 παρ. 1 στ. β GDPR). Τα τεχνικά στοιχεία της επίσκεψης επεξεργάζονται για την ασφαλή λειτουργία της σελίδας (έννομο συμφέρον, άρθρο 6 παρ. 1 στ. στ GDPR).',
          'Κρατάμε τα στοιχεία σας μόνο όσο χρειάζεται για αυτόν τον σκοπό, εκτός αν ο νόμος ορίζει διαφορετικά. Δεν πουλάμε και δεν δίνουμε τα στοιχεία σας σε τρίτους για διαφήμιση.',
        ],
      },
      {
        title: 'Τα δικαιώματά σας',
        text: [
          'Έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής, περιορισμού της επεξεργασίας, εναντίωσης και φορητότητας των δεδομένων σας. Για οποιοδήποτε αίτημα επικοινωνήστε μαζί μας στα παραπάνω στοιχεία.',
          'Έχετε επίσης δικαίωμα να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα.',
        ],
        links: [{ label: 'Αρχή Προστασίας Δεδομένων (www.dpa.gr)', href: 'https://www.dpa.gr' }],
      },
      {
        title: 'Αλλαγές',
        text: ['Μπορεί να ενημερώνουμε αυτή την πολιτική. Η ημερομηνία της τελευταίας ενημέρωσης φαίνεται στην αρχή της σελίδας.'],
      },
    ],
  },

  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 17 December 2026',
    intro:
      'We respect your privacy. This page explains what personal data this website processes, why, and what rights you have under the EU General Data Protection Regulation 2016/679 (GDPR) and Greek law.',
    sections: [
      {
        title: 'Data controller',
        lines: contact('en'),
      },
      {
        title: 'What data we collect',
        text: [
          'Our website is informational. It has no forms, needs no registration, and uses no cookies of our own and no analytics or advertising tools.',
          'If you contact us by phone or email, we use your name, phone number, email and anything else you tell us only to reply to you or to handle your reservation.',
        ],
      },
      {
        title: 'Website hosting',
        text: [
          'The website is hosted by Netlify. Like any web server, Netlify automatically logs technical details of each visit (such as IP address, browser type and time) to run and protect the site.',
        ],
      },
      {
        title: 'Third-party services',
        text: [
          "Google Fonts: the site's fonts are loaded from Google servers, which receive your IP address.",
          'Google Maps: the map in the "Location" section is loaded from Google, which may receive your IP address and use cookies under its own policy.',
          'Links to Facebook, Instagram, TripAdvisor and Google open those services, which apply their own privacy policies.',
          'Google and Netlify may process data outside the European Union, with the safeguards the GDPR provides for (such as standard contractual clauses).',
        ],
        links: [
          { label: 'Google privacy policy', href: 'https://policies.google.com/privacy?hl=en' },
          { label: 'Netlify privacy policy', href: 'https://www.netlify.com/privacy/' },
        ],
      },
      {
        title: 'Legal basis and retention',
        text: [
          'We process your contact details to answer your request or handle your reservation (Article 6(1)(b) GDPR). Technical visit data is processed to run the site securely (legitimate interest, Article 6(1)(f) GDPR).',
          'We keep your data only as long as needed for that purpose, unless the law requires otherwise. We do not sell your data or share it with third parties for advertising.',
        ],
      },
      {
        title: 'Your rights',
        text: [
          'You have the right to access, correct and delete your data, to restrict or object to its processing, and to data portability. To make a request, contact us using the details above.',
          'You also have the right to lodge a complaint with the Hellenic Data Protection Authority.',
        ],
        links: [{ label: 'Hellenic Data Protection Authority (www.dpa.gr)', href: 'https://www.dpa.gr/en' }],
      },
      {
        title: 'Changes',
        text: ['We may update this policy. The date of the last update is shown at the top of this page.'],
      },
    ],
  },
}

export default privacy
