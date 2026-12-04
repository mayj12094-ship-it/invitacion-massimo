import { useId } from 'react'
import { idSvg } from '../../lib/color.js'

// Rayos de sol suaves que giran lentamente detrás de los personajes.
export default function Rayos({ color = '#FFD56B', className = '', style }) {
  const id = idSvg(useId())
  const total = 18
  const cunias = Array.from({ length: total }, (_, i) => {
    const a1 = ((i * 2) / (total * 2)) * Math.PI * 2
    const a2 = ((i * 2 + 1) / (total * 2)) * Math.PI * 2
    const p = (a) => `${(100 * Math.cos(a)).toFixed(2)} ${(100 * Math.sin(a)).toFixed(2)}`
    return `M0 0L${p(a1)}A100 100 0 0 1 ${p(a2)}Z`
  })
  return (
    <svg className={className} style={style} viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}g`} cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity="0.75" />
          <stop offset="0.7" stopColor={color} stopOpacity="0.25" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill={`url(#${id}g)`}>
        {cunias.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}
