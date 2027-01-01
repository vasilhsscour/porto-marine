import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Day from './components/Day'
import About from './components/About'
import Gallery from './components/Gallery'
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
        <Day />
        <About />
        <Gallery />
        <Location />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
