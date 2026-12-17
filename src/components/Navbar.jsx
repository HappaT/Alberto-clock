import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import VisitorCounter from './VisitorCounter'
import { company } from '../data/company'
import { galleryTiles, lineupTiles, storeTiles, technologyTiles } from '../data/menus'
import './Navbar.css'

// the plain menu items (Products, Technology, Gallery and Store Locator have their own dropdowns)
const links = [
  { to: '/support', label: 'Support' },
  { to: '/about', label: 'About Us' },
]

// hover only opens the menu on a big screen with a mouse
const canHover = () => window.matchMedia?.('(min-width: 992px) and (hover: hover)').matches

// One top-level menu item with a dropdown of tiles.
// On a big screen it opens on hover; on a phone or tablet it opens on tap.
function MegaMenu({
  id,
  to,
  label,
  active,
  title,
  tiles,
  tilesClass = '',
  links: footerLinks = [],
  openMenu,
  setOpenMenu,
  onNavigate,
}) {
  const isOpen = openMenu === id

  return (
    <li
      className="nav-item has-mega"
      onMouseEnter={() => canHover() && setOpenMenu(id)}
      onMouseLeave={() => canHover() && setOpenMenu(null)}
    >
      <div className="mega-head">
        <NavLink to={to} className={`nav-link ${active ? 'active' : ''}`} onClick={onNavigate}>
          {label}
        </NavLink>
        <button
          type="button"
          className="mega-caret"
          aria-label={`Show the ${label.toLowerCase()} menu`}
          aria-expanded={isOpen}
          aria-controls={`mega-${id}`}
          onClick={() => setOpenMenu(canHover() || !isOpen ? id : null)}
        >
          <i className={`bi bi-chevron-${isOpen ? 'up' : 'down'}`}></i>
        </button>
      </div>

      <div id={`mega-${id}`} className={`mega-panel ${isOpen ? 'show' : ''}`}>
        <div className="container-fluid px-3 px-lg-4">
          <p className="mega-title">{title}</p>
          <ul className={`mega-tiles ${tilesClass}`}>
            {tiles.map((tile) => (
              <li key={tile.id}>
                <Link to={tile.to} onClick={onNavigate}>
                  {tile.icon ? (
                    <span className="city-ico">
                      <i className={`bi bi-${tile.icon}`}></i>
                    </span>
                  ) : (
                    <img src={tile.image} alt="" loading="lazy" />
                  )}
                  <span>{tile.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          {footerLinks.length > 0 && (
            <div className="mega-links">
              {footerLinks.map((link) => (
                <Link key={link.to} to={link.to} onClick={onNavigate}>
                  {link.label} <i className="bi bi-arrow-right"></i>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false) // the phone menu
  const [openMenu, setOpenMenu] = useState(null) // which dropdown is open (or null)
  const navRef = useRef(null)
  const { pathname } = useLocation()

  // Price List lives inside the Products menu, so Products stays highlighted
  const productsActive = pathname === '/products' || pathname === '/price-list'

  const closeAll = () => {
    setOpen(false)
    setOpenMenu(null)
  }

  // Esc, or a click outside the menu, closes the open dropdown
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const menuProps = { openMenu, setOpenMenu, onNavigate: closeAll }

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
            <img className="brand-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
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
              <MegaMenu
                id="products"
                to="/products"
                label="Products"
                active={productsActive}
                title="Shop by line-up"
                tiles={lineupTiles}
                links={[
                  { to: '/products', label: 'All products' },
                  { to: '/price-list', label: 'Price List' },
                ]}
                {...menuProps}
              />
              <MegaMenu
                id="technology"
                to="/technology"
                label="Technology"
                active={pathname === '/technology'}
                title="Explore by topic"
                tiles={technologyTiles}
                tilesClass="mega-tiles-4"
                links={[{ to: '/technology', label: 'All technology' }]}
                {...menuProps}
              />
              <MegaMenu
                id="gallery"
                to="/gallery"
                label="Gallery"
                active={pathname === '/gallery'}
                title="Browse by brand"
                tiles={galleryTiles}
                tilesClass="mega-tiles-9"
                links={[{ to: '/gallery', label: 'All photos' }]}
                {...menuProps}
              />
              <MegaMenu
                id="stores"
                to="/store-locator"
                label="Store Locator"
                title="Find a store"
                tiles={storeTiles}
                tilesClass="mega-tiles-5"
                {...menuProps}
              />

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
