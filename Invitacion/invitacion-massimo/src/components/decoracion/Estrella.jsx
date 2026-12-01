import { useId } from 'react'
import { P, aclarar, idSvg, oscurecer } from '../../lib/color.js'

const PUNTOS = (() => {
  const p = []
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180
    const r = i % 2 === 0 ? 43 : 20
    p.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(54 + r * Math.sin(a)).toFixed(2)}`)
  }
  return p.join(' ')
})()

// Estrella dorada redondeada con brillo.
export default function Estrella({ tam = 28, color = P.amarillo, className = '', style }) {
  const id = idSvg(useId())
  return (
    <svg
      className={className}
      style={style}
      width={tam}
      height={tam}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0.2" y1="0" x2="0.75" y2="1">
          <stop offset="0" stopColor={aclarar(color, 0.5)} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor={oscurecer(color, 0.14)} />
        </linearGradient>
      </defs>
      <polygon
        points={PUNTOS}
        fill={`url(#${id}g)`}
        stroke={oscurecer(color, 0.06)}
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <ellipse cx="39" cy="38" rx="6" ry="10" transform="rotate(-35 39 38)" fill="#fff" opacity="0.6" />
    </svg>
  )
}
