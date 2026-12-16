import { Link, useNavigate } from 'react-router-dom'
import { PHONE, SERVICE_AREA } from '../data/site'
import { telHref } from '../lib'
import { useFormValues, usePageTitle } from '../hooks'
import ChatLink from '../components/ChatLink'
import QuoteForm from '../components/QuoteForm'
import ServiceGrid from '../components/ServiceGrid'
import WallPreview from '../components/WallPreview'

export default function Home() {
  usePageTitle()
  const navigate = useNavigate()
  const [values, setValues] = useFormValues()

  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          {/* <h1>Give your home a fresh start</h1> */}
          <h1>HARIQ Home Renovations </h1>
          <p className="lead">Painting, drywall, floors, kitchens, bathrooms, full renovations and the small installs in between in {SERVICE_AREA}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/quote">Get a quote</Link>
            <Link className="btn btn-secondary" to="/appointment">Book an appointment</Link>
          </div>
        </div>
        <WallPreview
          onQuote={(name) =>
            navigate('/quote', { state: { service: 'Painting', details: `Wall color: ${name}` } })
          }
        />
      </section>

      <section className="section container" aria-labelledby="projects-h">
        <h2 id="projects-h">Pick your project</h2>
        <p className="subline">Choose a card to see the job and ask for a quote</p>
        <ServiceGrid columns={4} />
      </section>

      <section className="band" aria-labelledby="emergency-h">
        <div className="container band-inner">
          {/* <h2 id="emergency-h">Emergency property damage restoration and reconstruction</h2> */}
          <h2 id="emergency-h">We're home owners ourselves, so we understand your needs</h2>
          <div className="btn-row">
            <a className="btn btn-light" href={telHref(PHONE)}>Call {PHONE}</a>
            <ChatLink className="btn btn-outline-light">WhatsApp</ChatLink>
            <Link className="text-link-light" to="/services/emergency">What to do first</Link>
          </div>
        </div>
      </section>

      <section className="section container" aria-labelledby="quote-h">
        <div className="form-split">
          <div>
            <h2 id="quote-h">Tell us about the job</h2>
            <p className="subline">Choose a quote or an appointment. WhatsApp opens with your details filled in, and you press send there.</p>
          </div>
          <QuoteForm values={values} onChange={setValues} />
        </div>
      </section>
    </>
  )
}
