import { SERVICES } from '../data/services'
import type { Service } from '../data/services'
import ServiceCard from './ServiceCard'

export default function ServiceGrid({ items = SERVICES, columns }: { items?: Service[]; columns?: 4 }) {
  return (
    <ul className={`grid-services${columns === 4 ? ' cols-4' : ''}`}>
      {items.map((s) => (
        <li key={s.slug}><ServiceCard service={s} /></li>
      ))}
    </ul>
  )
}
