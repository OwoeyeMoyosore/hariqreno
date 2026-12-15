import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="container section">
      <h1 className="h1-page">Page not found</h1>
      <p className="lead">That page does not exist.</p>
      <div className="btn-row">
        <Link className="btn btn-primary" to="/">Go to home</Link>
        <Link className="btn btn-secondary" to="/services">See services</Link>
      </div>
    </div>
  )
}
