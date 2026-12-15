export default function About() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:py-28"
    >
      <div>
        <h2 className="mb-5 font-head text-3xl font-bold md:text-4xl">Γεύσεις από τη θάλασσα</h2>
        {/* TODO: αντικατέστησε με το δικό σας κείμενο */}
        <p className="mb-4 max-w-prose">
          Το Porto Marine βρίσκεται δίπλα στη θάλασσα. Εδώ θα γράψετε δύο-τρεις προτάσεις για την
          ιστορία του μαγαζιού και την κουζίνα σας.
        </p>
        <p className="max-w-prose">
          Πείτε ποια πιάτα ξεχωρίζουν, από πού προέρχονται οι πρώτες ύλες και τι θα βρει ο
          επισκέπτης στο τραπέζι του.
        </p>
      </div>

      <img
        src="/images/about.jpg"
        alt="Το τραπέζι δίπλα στη θάλασσα στο Porto Marine"
        loading="lazy"
        className="aspect-4/3 w-full rounded-2xl bg-harbor/10 object-cover"
      />
    </section>
  )
}