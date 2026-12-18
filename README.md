# Porto Marine – ιστοσελίδα

Ιστοσελίδα για το παραθαλάσσιο εστιατόριο Porto Marine (Παλούκι Αμαλιάδας, Ηλεία).
Φτιαγμένη με **React + Vite + Tailwind CSS**, δίγλωσση (ελληνικά στο `/`, αγγλικά στο `/en/`).

## Απαιτήσεις

- [Node.js](https://nodejs.org) (έκδοση LTS)

## Εκκίνηση

```bash
npm install        # μία φορά, κατεβάζει τα πακέτα
npm run dev        # τοπικός server, συνήθως στο http://localhost:5173
```

Τα αγγλικά ανοίγουν στο `http://localhost:5173/en/`.

## Εντολές

| Εντολή | Τι κάνει |
|---|---|
| `npm run dev` | Τρέχει τη σελίδα τοπικά, με άμεση ανανέωση |
| `npm run build` | Φτιάχνει τον φάκελο `dist/` που ανεβαίνει στο hosting, με τις σελίδες έτοιμες σε HTML (prerender) |
| `npm run preview` | Δείχνει τοπικά τη σελίδα όπως θα είναι μετά το build |

## Δομή

```
index.html          Ελληνική σελίδα (/)
en/index.html       Αγγλική σελίδα (/en/)
menu/index.html     Σελίδα μενού (/menu/, και /en/menu/ στα αγγλικά)
vite.config.js      Ρυθμίσεις Vite
vite-plugin-seo.js  Φτιάχνει meta, hreflang, JSON-LD (εστιατόριο, μενού, συχνές ερωτήσεις), sitemap.xml, robots.txt, llms.txt
scripts/prerender.js  Μετά το build βάζει το έτοιμο HTML σε κάθε σελίδα (για Google και AI bots)
.env                Το domain της σελίδας (VITE_SITE_URL)
public/             Αρχεία που σερβίρονται όπως είναι (φωτογραφίες, favicon)
src/
  components/       Τα κομμάτια της σελίδας (Navbar, Hero, Menu, Footer…)
  data/             Στοιχεία: info.js, menu.json, faq.js, slides.js, gallery.js
  entry-server.jsx  Απόδοση των σελίδων σε HTML κατά το build (prerender)
  i18n/             Μεταφράσεις EL/EN
  seo.js            Τίτλοι και περιγραφές για το Google
```

## Πώς αλλάζω περιεχόμενο

| Θέλω να αλλάξω | Αρχείο |
|---|---|
| Τηλέφωνα, email, διεύθυνση, ωράριο, links social | `src/data/info.js` |
| Κείμενα της σελίδας (ελληνικά και αγγλικά) | `src/i18n/translations.js` |
| Τίτλο και περιγραφή για το Google | `src/seo.js` |
| Πιάτα και τιμές | `src/data/menu.json` |
| Πιάτα που ξεχωρίζουν στην αρχική | `src/data/highlights.js` |
| Συχνές ερωτήσεις | `src/data/faq.js` |
| Φωτογραφίες (πρώτη οθόνη / γκαλερί) | `src/data/slides.js`, `src/data/gallery.js` |
| Φωτογραφίες καρουζέλ / gallery | φωτογραφία στο `public/images/` και γραμμή στο `src/data/slides.js` ή `gallery.js` |
| Χρώματα και γραμματοσειρές | `src/index.css` |

Νέο πιάτο στο `menu.json`: το `name` (και το `desc`, αν υπάρχει) γράφεται και στις δύο γλώσσες:

```json
{ "name": { "el": "Τσιπούρα", "en": "Sea bream" }, "price": 12 }
```

Μετά από κάθε αλλαγή κάνεις νέο build και ανεβάζεις ξανά τη σελίδα (δες παρακάτω).

## Deploy (δημοσίευση)

Η σελίδα είναι στατική. Το `npm run build` φτιάχνει τον φάκελο `dist/`, και αυτός είναι
το μόνο που χρειάζεται ένα hosting. Τα δωρεάν πλάνα των Netlify, Cloudflare Pages και
Vercel αρκούν για μια σελίδα εστιατορίου.

### Πριν το πρώτο deploy

1. Αποφάσισε το domain (π.χ. `https://www.portomarine.gr`).
2. Βάλε το στο αρχείο `.env`, χωρίς `/` στο τέλος:

   ```
   VITE_SITE_URL=https://www.portomarine.gr
   ```

   Το χρησιμοποιούν το canonical link, το sitemap, το Open Graph και τα structured data.
   Αν μείνει `example.com`, το Google θα βλέπει λάθος διευθύνσεις.
3. Συμπλήρωσε ό,τι λείπει στο `src/data/info.js`, και τις φωτογραφίες στο `public/images/`.
4. Τρέξε `npm run build` και `npm run preview`. Έλεγξε και τις δύο γλώσσες (`/` και `/en/`).

### Επιλογή Α: Netlify, με drag and drop (η πιο απλή)

1. Τρέξε `npm run build`.
2. Μπες στο [app.netlify.com/drop](https://app.netlify.com/drop) (θέλει δωρεάν λογαριασμό).
3. Σύρε μέσα ολόκληρο τον φάκελο **`dist`** (όχι το project).
4. Παίρνεις αμέσως μια προσωρινή διεύθυνση `κάτι.netlify.app`.

Για κάθε αλλαγή: νέο `npm run build` και νέο ανέβασμα του `dist`.

### Επιλογή Β: GitHub + αυτόματο deploy (προτείνεται για συνεχή χρήση)

Κάθε φορά που ανεβάζεις αλλαγές στο GitHub, η σελίδα ενημερώνεται μόνη της.

1. Φτιάξε ένα αποθετήριο στο GitHub και ανέβασε το project (το `.gitignore` αφήνει έξω το `node_modules` και το `dist`).
2. Στο Netlify, στο Cloudflare Pages ή στο Vercel διάλεξε «import from Git» και επέλεξε το αποθετήριο.
3. Ρυθμίσεις build:
   - **Build command:** `npm run build`
   - **Output / publish directory:** `dist`
4. Πρόσθεσε μεταβλητή περιβάλλοντος (Environment variable):
   `VITE_SITE_URL` = το domain σου.
5. Πάτα Deploy.

> Σημαντικό: **μην** ενεργοποιήσεις ρύθμιση τύπου «redirect όλα στο index.html» (SPA fallback).
> Η σελίδα έχει δύο ξεχωριστά αρχεία (`/` και `/en/`) και αυτό θα χαλούσε τα αγγλικά.

(Τα ονόματα των μενού αλλάζουν κατά καιρούς σε κάθε υπηρεσία, αλλά οι ρυθμίσεις είναι οι ίδιες.)

### Δικό σου domain

1. Αγόρασε το domain από εταιρεία που πουλά domains. Τα `.gr` πωλούνται μέσω διαπιστευμένων registrars, και κοστίζουν περίπου όσο ένα μικρό ετήσιο συνδρομητικό.
2. Στο hosting που διάλεξες, άνοιξε τις ρυθμίσεις domain («Domain management» / «Custom domains») και πρόσθεσε το domain.
3. Η υπηρεσία θα σου δείξει ποιες εγγραφές DNS να βάλεις στον registrar (συνήθως μία `A` ή `CNAME` εγγραφή, ή διαφορετικούς nameservers). Βάλε ακριβώς αυτές. Η ενεργοποίηση μπορεί να πάρει από λίγα λεπτά έως 24-48 ώρες.
4. Το HTTPS (πιστοποιητικό ασφαλείας) ενεργοποιείται αυτόματα.
5. Διάλεξε ένα βασικό όνομα, με ή χωρίς `www`, και κάνε το άλλο να μεταφέρει σε αυτό. Αυτό που διάλεξες πρέπει να είναι το ίδιο και στο `VITE_SITE_URL`.
6. Αν άλλαξες το `.env` μετά το πρώτο deploy, κάνε νέο build και νέο deploy.

## Μετά το deploy

- [ ] Άνοιξε τη σελίδα από κινητό και δες και τις δύο γλώσσες (`/` και `/en/`).
- [ ] Έλεγξε ότι ανοίγει το `https://το-domain-σου/sitemap.xml` και το `/robots.txt`.
- [ ] Εγγραφή στο [Google Search Console](https://search.google.com/search-console) και υποβολή του `sitemap.xml`.
- [ ] Στο **Google Business Profile**: πρόσθεσε το website, το ίδιο ωράριο και φωτογραφίες, και απάντα στις κριτικές.
- [ ] Βάλε το link της σελίδας σε Facebook, Instagram και TripAdvisor.
- [ ] Έλεγξε με τον [Rich Results Test](https://search.google.com/test/rich-results) ότι διαβάζονται τα στοιχεία του εστιατορίου.
- [ ] Στείλε το link στο Facebook Sharing Debugger αν η εικόνα προεπισκόπησης δεν εμφανίζεται σωστά.

## Συχνά προβλήματα

| Πρόβλημα | Λύση |
|---|---|
| `npm: command not found` | Δεν έχεις εγκαταστήσει το Node.js |
| Τα αγγλικά δίνουν 404 | Έλεγξε ότι ανέβηκε όλος ο φάκελος `dist` (έχει υποφάκελο `en`) και ότι δεν έχεις SPA fallback |
| Το Google δείχνει `example.com` | Άλλαξε το `VITE_SITE_URL` και κάνε νέο build |
| Δεν φαίνεται φωτογραφία | Έλεγξε ότι το όνομα στο `slides.js` / `gallery.js` ταυτίζεται με το αρχείο στο `public/images/` |
| Στο favicon φαίνεται το παλιό | Καθάρισε την προσωρινή μνήμη του browser (Ctrl+F5). Στο Google μπορεί να αργήσει μέρες |