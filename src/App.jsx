import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import MenuHighlights from './components/MenuHighlights'
import Location from './components/Location'
import Reviews from './components/Reviews'
import MobileBar from './components/MobileBar'
import Faq from './components/Faq'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <MenuHighlights />
        <Reviews />
        <Location />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}