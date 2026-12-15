import Breadcrumb from '../components/Breadcrumb'
import ChatLink from '../components/ChatLink'
import ServiceGrid from '../components/ServiceGrid'
import { usePageTitle } from '../hooks'

export default function ServicesPage() {
  usePageTitle('Services')
  return (
    <div className="container section">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
      <h1 className="h1-page">What do you need done?</h1>
      <p className="lead">Choose a service to see what it covers and ask for a quote</p>
      <ServiceGrid />
      <section className="panel" aria-labelledby="unsure-h">
        <div>
          <h2 id="unsure-h" className="h3">Not sure which one?</h2>
          <p>Describe the job in the chat and send a photo</p>
        </div>
        <ChatLink className="btn btn-primary">Message on WhatsApp</ChatLink>
      </section>
    </div>
  )
}
