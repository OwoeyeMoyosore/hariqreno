import { useLocation } from 'react-router-dom'
import { PHONE } from '../data/site'
import { telHref } from '../lib'
import { useFormValues, usePageTitle } from '../hooks'
import type { Mode } from '../hooks'
import Breadcrumb from '../components/Breadcrumb'
import ChatLink from '../components/ChatLink'
import CheckList from '../components/CheckList'
import QuoteForm from '../components/QuoteForm'

const COPY: Record<Mode, { title: string; intro: string; ready: string[] }> = {
  quote: {
    title: 'Get a quote',
    intro: 'Tell us what needs doing. WhatsApp opens with your details filled in, and you press send there.',
    ready: ['The service you need', 'Rough sizes or number of rooms', 'Photos, added in the WhatsApp chat'],
  },
  appointment: {
    title: 'Book an appointment',
    intro: 'Suggest a date and the address. This sends a request, and the time is confirmed with you in the chat.',
    ready: ['A date that suits you', 'The property address', 'Anything to know about getting in or parking'],
  },
}

export default function FormPage({ kind }: { kind: Mode }) {
  const copy = COPY[kind]
  usePageTitle(copy.title)
  const state = useLocation().state as { service?: string; details?: string } | null
  const [values, setValues] = useFormValues({ mode: kind, service: state?.service, details: state?.details ?? '' })

  return (
    <div className="container section">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: copy.title }]} />
      <div className="form-split">
        <div>
          <h1 className="h1-page">{copy.title}</h1>
          <p className="lead">{copy.intro}</p>
          <h2 className="h4">Have ready</h2>
          <CheckList items={copy.ready} />
          <div className="btn-row">
            <a className="btn btn-secondary" href={telHref(PHONE)}>Call {PHONE}</a>
            <ChatLink className="btn btn-secondary">Message on WhatsApp</ChatLink>
          </div>
        </div>
        <QuoteForm values={values} onChange={setValues} />
      </div>
    </div>
  )
}
