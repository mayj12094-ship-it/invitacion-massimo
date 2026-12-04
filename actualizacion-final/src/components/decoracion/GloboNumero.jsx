import { useId } from 'react'
import { idSvg } from '../../lib/color.js'

// Globo metálico con el número 1.
export default function GloboNumero({ ancho = 70, className = '', style }) {
  const id = idSvg(useId())
  const forma =
    'M40 12h14q6 0 6 6v98h12q6 0 6 6v8q0 6-6 6H22q-6 0-6-6v-8q0-6 6-6h14V44l-12 8q-6 4-9-2l-3-6q-2-5 3-9l21-19q2-4 5-4z'
  return (
    <svg className={className} style={style} width={ancho} viewBox="0 0 90 176" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.35" stopColor="#FFD633" />
          <stop offset="0.7" stopColor="#FFCD00" />
          <stop offset="1" stopColor="#E0A800" />
        </linearGradient>
      </defs>
      <path d="M47 138c-4 8 4 14 0 21s4 11 0 16" fill="none" stroke="#9AA7BD" strokeWidth="1.5" strokeLinecap="round" />
      <path d={forma} fill={`url(#${id}g)`} stroke="#C99400" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M44 20v94M22 124h20" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
      <circle cx="49" cy="26" r="2.6" fill="#fff" opacity="0.8" />
    </svg>
  )
}
