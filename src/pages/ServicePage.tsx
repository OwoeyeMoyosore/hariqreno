import { Link, useParams } from 'react-router-dom'
import { PHONE } from '../data/site'
import { SAFETY_STEPS, SERVICES, getService } from '../data/services'
import { telHref } from '../lib'
import { scrollToForm, useFormValues, usePageTitle, withWallColor } from '../hooks'
import Breadcrumb from '../components/Breadcrumb'
import ChatLink from '../components/ChatLink'
import CheckList from '../components/CheckList'
import QuoteForm from '../components/QuoteForm'
import ServiceGrid from '../components/ServiceGrid'
import WallPreview from '../components/WallPreview'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams()
  return <ServiceView key={slug} slug={slug} />
}

function ServiceView({ slug }: { slug?: string }) {
  const service = getService(slug)
  usePageTitle(service?.name)
  const [values, setValues] = useFormValues({ service: service?.formValue })

  if (!service) return <NotFound />

  const isEmergency = service.slug === 'emergency'
  const isPainting = service.slug === 'painting'
  const start = SERVICES.indexOf(service)
  const four = [1, 2, 3, 4].map((n) => SERVICES[(start + n) % SERVICES.length])

  const openForm = (mode: 'quote' | 'appointment') => {
    setValues((v) => ({ ...v, mode }))
    scrollToForm()
  }

  return (
    <>
      <div className="container">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: service.name }]} />
      </div>

      <section className="hero container hero-service">
        <div className="hero-copy">
          <h1>{service.headline}</h1>
          <p className="lead">{service.lead}</p>
          <div className="btn-row">
            {isEmergency ? (
              <>
                <a className="btn btn-primary" href={telHref(PHONE)}>Call {PHONE}</a>
                <ChatLink className="btn btn-secondary">Send photos on WhatsApp</ChatLink>
              </>
            ) : (
              <>
                <button type="button" className="btn btn-primary" onClick={() => openForm('quote')}>Get a quote</button>
                <button type="button" className="btn btn-secondary" onClick={() => openForm('appointment')}>Book an appointment</button>
              </>
            )}
          </div>
        </div>
        {isPainting ? (
          <WallPreview
            onQuote={(name) => {
              setValues((v) => ({ ...v, mode: 'quote', service: 'Painting', details: withWallColor(v.details, name) }))
              scrollToForm()
            }}
          />
        ) : (
          <div className="frame">
            <img src={service.image} width={service.width} height={service.height} alt={service.alt} fetchPriority="high" />
            <span className="chip-strip" style={{ background: service.chip }} aria-hidden="true" />
          </div>
        )}
      </section>

      {isEmergency && (
        <section className="band" aria-labelledby="safe-h">
          <div className="container band-inner band-col">
            <h2 id="safe-h">First, stay safe</h2>
            <ol className="steps">
              {SAFETY_STEPS.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </section>
      )}

      <section className="section container" aria-labelledby="include-h">
        <h2 id="include-h">What the job can include</h2>
        <ul className="tiles">
          {service.tiles.map((t) => (
            <li key={t.title} className="card tile">
              <span className="tile-chip" style={{ background: service.chip }} aria-hidden="true" />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section container">
        <div className="form-split">
          <div>
            <h2>{isEmergency ? 'Tell us about the damage' : 'Get your quote'}</h2>
            <p className="subline">The service is already selected. WhatsApp opens with your details filled in, and you press send there.</p>
            <h3 className="h4">Helpful to send</h3>
            <CheckList items={service.tips} />
          </div>
          <QuoteForm values={values} onChange={setValues} />
        </div>
      </section>

      <section className="section container" aria-labelledby="other-h">
        <h2 id="other-h">Other services</h2>
        <ServiceGrid items={four} columns={4} />
        <p className="more"><Link to="/services">See all services</Link></p>
      </section>
    </>
  )
}
