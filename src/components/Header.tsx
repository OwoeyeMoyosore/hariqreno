import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BRAND, PHONE } from '../data/site'
import { telHref } from '../lib'
import ChatLink from './ChatLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header-bar">
        <Link to="/" className="logo" aria-label={`${BRAND} home`}>
          <img src="/images/logo.jpg" alt="" />
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/services/emergency">Emergency</NavLink>
          <a href={telHref(PHONE)}>Call {PHONE}</a>
          <ChatLink>WhatsApp</ChatLink>
        </nav>
        <div className="header-actions">
          <a className="icon-btn call-icon" href={telHref(PHONE)} aria-label={`Call ${PHONE}`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
          </a>
          <Link className="btn btn-primary btn-sm" to="/quote" onClick={close}>Get a quote</Link>
          <button
            type="button"
            className="btn btn-secondary btn-sm menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="nav-mobile" aria-label="Menu" hidden={!open} onClick={close}>
        <div className="container">
          <Link to="/services">Services</Link>
          <Link to="/services/emergency">Emergency</Link>
          <a href={telHref(PHONE)}>Call {PHONE}</a>
          <ChatLink>WhatsApp</ChatLink>
        </div>
      </nav>
    </header>
  )
}
