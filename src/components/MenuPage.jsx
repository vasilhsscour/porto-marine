import Footer from './Footer'
import Menu from './Menu'
import MobileBar from './MobileBar'
import Navbar from './Navbar'

// Σελίδα /menu/ (και /en/menu/): ολόκληρο το μενού. Κατάλληλη και για QR code στα τραπέζια.
export default function MenuPage() {
  return (
    <>
      <Navbar page="menu" />
      <main>
        <Menu />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
