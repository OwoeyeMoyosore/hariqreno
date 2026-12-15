import { Link } from 'react-router-dom'
import type { Service } from '../data/services'

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link to={`/services/${service.slug}`} className="card service-card">
      <span className="card-photo">
        <img src={service.image} width={service.width} height={service.height} alt={service.alt} loading="lazy" />
      </span>
      <span className="chip-strip" style={{ background: service.chip }} aria-hidden="true" />
      <span className="card-name">{service.name}</span>
      <span className="card-line">{service.oneLiner}</span>
    </Link>
  )
}
