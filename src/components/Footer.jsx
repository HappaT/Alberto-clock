
import { Link } from 'react-router-dom'
import { allPages } from '../data/pages'
import { company } from '../data/company'
import './Footer.css'

const byPath = Object.fromEntries(allPages.map((page) => [page.path, page]))

const columns = [
  { title: 'Explore', paths: ['/', '/products', '/price-list', '/technology', '/gallery'] },
  { title: 'Help', paths: ['/store-locator', '/support', '/about', '/contact', '/site-map'] },
]

function Footer() {
  const year = new Date().getFullYear()

  const address = Array.isArray(company.address)
    ? company.address.join(', ')
    : company.address || ''

  const phone = company.phone || ''
  const email = company.email || ''

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <p className="footer-brand">
              <i className="bi bi-watch"></i> {company.name}
            </p>

            <p className="footer-text">{company.tagline}</p>

            <button
              type="button"
              className="btn btn-outline-gold btn-sm"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <i className="bi bi-arrow-up"></i> Back to top
            </button>
          </div>

          {columns.map((col) => (
            <div className="col-6 col-lg-2" key={col.title}>
              <h2 className="footer-title">{col.title}</h2>

              <ul className="footer-links">
                {col.paths.map((path) => (
                  <li key={path}>
                    {byPath[path] && (
                      <Link to={path}>{byPath[path].label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-lg-4">
            <h2 className="footer-title">Contact</h2>

            <ul className="footer-contact">
              {address && (
                <li>
                  <i className="bi bi-geo-alt"></i> {address}
                </li>
              )}

              {phone && (
                <li>
                  <i className="bi bi-telephone"></i>{' '}
                  <a href={`tel:${phone.replace(/\s/g, '')}`}>
                    {phone}
                  </a>
                </li>
              )}

              {email && (
                <li>
                  <i className="bi bi-envelope"></i>{' '}
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>

          <span>Alberto Watches is not affiliated with any watch brand.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
