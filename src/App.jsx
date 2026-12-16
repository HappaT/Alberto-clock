import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Ticker from './components/Ticker'
import Home from './pages/Home'
import Products from './pages/Products'
import PriceList from './pages/PriceList'
import Technology from './pages/Technology'
import Gallery from './pages/Gallery'
import StoreLocator from './pages/StoreLocator'
import Support from './pages/Support'
import About from './pages/About'
import Contact from './pages/Contact'
import SiteMap from './pages/SiteMap'
import NotFound from './pages/NotFound'

function App() {
  const location = useLocation()

  // start every new page at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="app-shell">
      <Navbar />
      {/* key makes the fade-in play again on every page change */}
      <main key={location.pathname} className="page-fade container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/price-list" element={<PriceList />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/store-locator" element={<StoreLocator />} />
          <Route path="/support" element={<Support />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/site-map" element={<SiteMap />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Ticker />
    </div>
  )
}

export default App
