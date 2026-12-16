import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import VisitorCounter from './VisitorCounter'
import { company } from '../data/company'
import './Navbar.css'

const picture = (name) => `${import.meta.env.BASE_URL}images/watches/${name}.svg`

// the tiles inside the Products menu
const lineups = [
  { id: 'luxury', name: 'Luxury', image: picture('midnight-dress-watch') },
  { id: 'vintage', name: 'Vintage', image: picture('heritage-1960') },
  { id: 'smart', name: 'Smart Watches', image: picture('active-tracker') },
  { id: 'everyday', name: 'Everyday', image: picture('eco-drive-sport') },
  { id: 'clocks', name: 'Clocks', image: picture('mantel-clock') },
]

// the other menu items (Products has its own dropdown below)
const links = [
  { to: '/technology', label: 'Technology' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/store-locator', label: 'Store Locator' },
  { to: '/support', label: 'Support' },
  { to: '/about', label: 'About Us' },
]

// hover only opens the menu on a big screen with a mouse
const canHover = () =>
  window.matchMedia?.('(min-width: 992px) and (hover: hover)').matches

function Navbar() {
  const [open, setOpen] = useState(false) // the phone menu
  const [productsOpen, setProductsOpen] = useState(false) // the Products dropdown
  const navRef = useRef(null)
  const { pathname } = useLocation()

  // Price List lives inside the Products menu, so Products stays highlighted
  const productsActive = pathname === '/products' || pathname === '/price-list'

  const closeAll = () => {
    setOpen(false)
    setProductsOpen(false)
  }

  // Esc, or a click outside the menu, closes the Products dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setProductsOpen(false)
    }
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setProductsOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  return (
    <header className="alberto-header">
      {/* thin strip at the very top, like Bob's Watches */}
      <div className="topbar">
        <div className="container-fluid px-3 px-lg-4 topbar-inner">
          <span className="topbar-tagline">{company.tagline}</span>
          <div className="topbar-right">
            <a
              className="topbar-link d-none d-md-inline"
              href={`tel:${company.phone.replace(/\s/g, '')}`}
            >
              <i className="bi bi-telephone"></i> {company.phone}
            </a>
            <Link className="topbar-link" to="/contact">
              <i className="bi bi-envelope"></i> Contact Us
            </Link>
            <VisitorCounter />
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-dark" ref={navRef}>
        <div className="container-fluid px-3 px-lg-4">
          <NavLink to="/" className="navbar-brand alberto-logo" onClick={closeAll}>
            <img
              className="brand-logo"
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt=""
            />
            <span>
              Alberto <strong>Watch Company</strong>
            </span>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              {/* Products: a link plus a dropdown */}
              <li
                className="nav-item has-mega"
                onMouseEnter={() => canHover() && setProductsOpen(true)}
                onMouseLeave={() => canHover() && setProductsOpen(false)}
              >
                <div className="mega-head">
                  <NavLink
                    to="/products"
                    className={`nav-link ${productsActive ? 'active' : ''}`}
                    onClick={closeAll}
                  >
                    Products
                  </NavLink>
                  <button
                    type="button"
                    className="mega-caret"
                    aria-label="Show the products menu"
                    aria-expanded={productsOpen}
                    aria-controls="mega-products"
                    onClick={() => setProductsOpen(canHover() ? true : !productsOpen)}
                  >
                    <i className={`bi bi-chevron-${productsOpen ? 'up' : 'down'}`}></i>
                  </button>
                </div>

                <div id="mega-products" className={`mega-panel ${productsOpen ? 'show' : ''}`}>
                  <div className="container-fluid px-3 px-lg-4">
                    <p className="mega-title">Shop by line-up</p>
                    <ul className="mega-tiles">
                      {lineups.map((l) => (
                        <li key={l.id}>
                          <Link to={`/products?lineup=${l.id}`} onClick={closeAll}>
                            <img src={l.image} alt="" loading="lazy" />
                            <span>{l.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mega-links">
                      <Link to="/products" onClick={closeAll}>
                        All products <i className="bi bi-arrow-right"></i>
                      </Link>
                      <Link to="/price-list" onClick={closeAll}>
                        Price List <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {links.map((link) => (
                <li className="nav-item" key={link.to}>
                  <NavLink to={link.to} className="nav-link" onClick={closeAll}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar