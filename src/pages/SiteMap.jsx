import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'
import { pageGroups, allPages } from '../data/pages'
import './SiteMap.css'

function SiteMap() {
  return (
    <>
      <PageTitle
        title="Site Map"
        subtitle={`Every page of the website in one place (${allPages.length} pages).`}
      />

      <nav aria-label="Site map" className="row g-4 mt-1">
        {pageGroups.map((group) => (
          <div className="col-md-6 col-xl-4" key={group.title}>
            <section className="sitemap-card h-100">
              <h2>
                <i className={`bi ${group.icon}`}></i> {group.title}
              </h2>
              <ul>
                {group.pages.map((page) => (
                  <li key={page.path}>
                    <Link to={page.path}>
                      <i className="bi bi-chevron-right"></i> {page.label}
                    </Link>
                    <span>{page.description}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ))}
      </nav>
    </>
  )
}

export default SiteMap