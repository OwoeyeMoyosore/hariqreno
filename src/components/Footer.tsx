import { Link } from 'react-router-dom'
import { BRAND, PAINTS, PHONE,  SERVICE_AREA, TAGLINE } from '../data/site'
import { SERVICES } from '../data/services'
import { telHref } from '../lib'
import ChatLink from './ChatLink'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="strip" aria-hidden="true">
        {PAINTS.map((p) => (
          <span key={p.name} style={{ background: p.color }} />
        ))}
      </div>
      <div className="container">
        <div className="footer-cta">
          <p className="footer-big">Ready when your home is</p>
          <div className="btn-row">
            <Link className="btn btn-light" to="/quote">Get a quote</Link>
            <Link className="btn btn-outline-light" to="/appointment">Book an appointment</Link>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <Link to="/" className="footer-brand" aria-label={`${BRAND} home`}>
              <img src="/images/logo.jpg" alt="" />
            </Link>
            <p>{TAGLINE}</p>
          </div>
          <div>
            <h2 className="footer-h">Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer-h">Contact</h2>
            <ul>
              <li><a href={telHref(PHONE)}>Call {PHONE}</a></li>
              <li><ChatLink>Message on WhatsApp</ChatLink></li>
              <li><span className="footer-area">Serving {SERVICE_AREA}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 {BRAND}</p>
          {/* <p className="credit">{PHOTO_CREDIT}</p> */}
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}>Back to top</a>
        </div>
      </div>
    </footer>
  )
}
