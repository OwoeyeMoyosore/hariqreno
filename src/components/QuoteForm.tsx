import { useId, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { SERVICES } from '../data/services'
import { BRAND } from '../data/site'
import type { FormValues, Mode } from '../hooks'
import ChatLink from './ChatLink'

interface Props {
  values: FormValues
  onChange: Dispatch<SetStateAction<FormValues>>
  heading?: string
  headingLevel?: 'h2' | 'h3'
}

function buildMessage(v: FormValues): string {
  const lines: string[] =
    v.mode === 'quote'
      ? [`Hello ${BRAND}, I would like a quote for ${v.service}.`]
      : [`Hello ${BRAND}, I would like to book an appointment for ${v.service}.`]
  lines.push(`Name: ${v.name.trim()}.`, `Phone: ${v.phone.trim()}.`)
  if (v.mode === 'appointment') {
    if (v.date) lines.push(`Preferred date: ${v.date}.`)
    if (v.address.trim()) lines.push(`Address: ${v.address.trim()}.`)
  }
  if (v.details.trim()) lines.push(`Details: ${v.details.trim()}`)
  return lines.join(' ')
}

export default function QuoteForm({ values, onChange, heading, headingLevel = 'h2' }: Props) {
  const uid = useId()
  const [attempted, setAttempted] = useState(false)
  const [touched, setTouched] = useState({ name: false, phone: false })

  const nameError = values.name.trim() ? '' : 'Enter your name'
  const phoneError = values.phone.replace(/\D/g, '').length >= 7 ? '' : 'Enter a phone number with at least 7 digits'
  const showName = (attempted || touched.name) && nameError
  const showPhone = (attempted || touched.phone) && phoneError
  const valid = !nameError && !phoneError

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) =>
    onChange((v) => ({ ...v, [key]: value }))

  const Heading = headingLevel

  return (
    <form
      id="quote-form"
      tabIndex={-1}
      className="card form"
      noValidate
      onSubmit={(e) => e.preventDefault()}
      aria-labelledby={heading ? `${uid}-h` : undefined}
      aria-label={heading ? undefined : 'Request form'}
    >
      {heading && <Heading id={`${uid}-h`} className="form-title">{heading}</Heading>}

      <div className="segmented" role="group" aria-label="Request type">
        {(['quote', 'appointment'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={values.mode === m}
            onClick={() => set('mode', m)}
          >
            {m === 'quote' ? 'Quote' : 'Appointment'}
          </button>
        ))}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-service`}>Service</label>
        <select id={`${uid}-service`} value={values.service} onChange={(e) => set('service', e.target.value)}>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.formValue}>{s.formValue}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-name`}>Your name</label>
        <input
          id={`${uid}-name`}
          type="text"
          autoComplete="name"
          value={values.name}
          aria-invalid={!!showName}
          aria-describedby={showName ? `${uid}-name-err` : undefined}
          onChange={(e) => set('name', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        />
        {showName && <p className="error" id={`${uid}-name-err`}>{nameError}</p>}
      </div>

      <div className="field">
        <label htmlFor={`${uid}-phone`}>Phone number</label>
        <input
          id={`${uid}-phone`}
          type="tel"
          autoComplete="tel"
          value={values.phone}
          aria-invalid={!!showPhone}
          aria-describedby={showPhone ? `${uid}-phone-err` : undefined}
          onChange={(e) => set('phone', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
        />
        {showPhone && <p className="error" id={`${uid}-phone-err`}>{phoneError}</p>}
      </div>

      {values.mode === 'appointment' && (
        <>
          <div className="field">
            <label htmlFor={`${uid}-date`}>Preferred date</label>
            <input id={`${uid}-date`} type="date" value={values.date} onChange={(e) => set('date', e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor={`${uid}-address`}>Property address</label>
            <input
              id={`${uid}-address`}
              type="text"
              autoComplete="street-address"
              value={values.address}
              onChange={(e) => set('address', e.target.value)}
            />
          </div>
        </>
      )}

      <div className="field">
        <label htmlFor={`${uid}-details`}>Details (optional)</label>
        <textarea
          id={`${uid}-details`}
          rows={4}
          value={values.details}
          onChange={(e) => set('details', e.target.value)}
        />
      </div>

      <ChatLink
        text={valid ? buildMessage(values) : undefined}
        className={`btn btn-primary btn-block${valid ? '' : ' is-disabled'}`}
        aria-disabled={!valid}
        onClick={(e) => {
          if (!valid) {
            e.preventDefault()
            setAttempted(true)
          }
        }}
      >
        Continue on WhatsApp
      </ChatLink>
    </form>
  )
}
