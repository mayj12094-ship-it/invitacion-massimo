import { useId } from 'react'
import { P, aclarar, idSvg, oscurecer } from '../../lib/color.js'

// Globo brillante con nudo y cuerda.
export default function Globo({ color = P.rojo, ancho = 56, cuerda = true, className = '', style, children }) {
  const id = idSvg(useId())
  const alto = cuerda ? 112 : 76
  return (
    <svg
      className={className}
      style={style}
      width={ancho}
      viewBox={`0 0 60 ${alto}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}g`} cx="0.36" cy="0.3" r="0.78">
          <stop offset="0" stopColor={aclarar(color, 0.5)} />
          <stop offset="0.45" stopColor={color} />
          <stop offset="1" stopColor={oscurecer(color, 0.24)} />
        </radialGradient>
      </defs>
      {cuerda && (
        <path
          d="M30 74c-3.5 6.5 3.5 11.5 0 18s3.5 11.5 0 19"
          fill="none"
          stroke="#9AA7BD"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
      <path
        d="M30 3C14.5 3 4 15.6 4 31.5 4 50 18.5 64.5 27.6 69.4h4.8C41.5 64.5 56 50 56 31.5 56 15.6 45.5 3 30 3Z"
        fill={`url(#${id}g)`}
      />
      <path d="M26.2 74.6 30 68.6l3.8 6z" fill={oscurecer(color, 0.18)} />
      <ellipse cx="19" cy="21" rx="5.5" ry="10" transform="rotate(-28 19 21)" fill="#fff" opacity="0.55" />
      <circle cx="16.5" cy="36" r="2.2" fill="#fff" opacity="0.4" />
      {children}
    </svg>
  )
}
