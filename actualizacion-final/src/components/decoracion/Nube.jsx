import { useId } from 'react'
import { idSvg } from '../../lib/color.js'

// Nube esponjosa con volumen suave.
export default function Nube({ ancho = 120, className = '', style }) {
  const id = idSvg(useId())
  return (
    <svg
      className={className}
      style={style}
      width={ancho}
      viewBox="0 0 120 66"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="6" x2="0" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.62" stopColor="#F5FAFF" />
          <stop offset="1" stopColor="#D3E7F6" />
        </linearGradient>
      </defs>
      <ellipse cx="62" cy="60" rx="48" ry="4.5" fill="#8DB8D8" opacity="0.18" />
      <g fill={`url(#${id}g)`}>
        <rect x="8" y="34" width="104" height="23" rx="11.5" />
        <circle cx="31" cy="37" r="16" />
        <circle cx="55" cy="27" r="21" />
        <circle cx="81" cy="31" r="17" />
        <circle cx="99" cy="41" r="12" />
      </g>
      <path
        d="M22 33c2-6 7-9 13-9M45 17c5-5 13-6 19-2M76 20c4-2 9-1 12 2"
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  )
}
