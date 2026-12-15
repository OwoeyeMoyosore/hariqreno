import { useState } from 'react'
import { PAINTS, WALL_PATH } from '../data/site'
import { getService } from '../data/services'

interface Props {
  onQuote: (colorName: string) => void
}

export default function WallPreview({ onQuote }: Props) {
  const [index, setIndex] = useState(2)
  const paint = PAINTS[index]
  const photo = getService('full-home')!

  return (
    <div className="wall">
      <div className="wall-photo">
        <img src={photo.image} width={photo.width} height={photo.height} alt={photo.alt} fetchPriority="high" />
        <svg viewBox="0 0 800 533" preserveAspectRatio="none" aria-hidden="true">
          <path className="wall-fill" d={WALL_PATH} fillRule="evenodd" style={{ fill: paint.color }} />
        </svg>
      </div>
      <div className="wall-card">
        <p className="wall-label">Try a wall color: <strong>{paint.name}</strong></p>
        <div className="swatches" role="group" aria-label="Wall colors">
          {PAINTS.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className="swatch"
              style={{ background: p.color }}
              aria-pressed={i === index}
              aria-label={`${p.name} wall color`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button type="button" className="btn btn-dark" onClick={() => onQuote(paint.name)}>Quote this color</button>
      </div>
    </div>
  )
}
