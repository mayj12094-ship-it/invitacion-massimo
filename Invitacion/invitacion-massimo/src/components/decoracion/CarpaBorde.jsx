import { useId } from 'react'
import { P, aclarar, idSvg, oscurecer } from '../../lib/color.js'

// Borde superior de carpa de circo: franjas, cenefa ondulada, cordón y esferas doradas.
export default function CarpaBorde({ franjas = 10, className = '', style }) {
  const id = idSvg(useId())
  const ancho = franjas * 40
  const indices = Array.from({ length: franjas }, (_, i) => i)
  return (
    <svg
      className={className}
      style={style}
      width="100%"
      viewBox={`0 0 ${ancho} 100`}
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}r`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={oscurecer(P.rojo, 0.16)} />
          <stop offset="0.5" stopColor={aclarar(P.rojo, 0.18)} />
          <stop offset="1" stopColor={oscurecer(P.rojo, 0.16)} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#EDE6DA" />
          <stop offset="0.5" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EDE6DA" />
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="1" stopColor="#E6A800" />
        </linearGradient>
        <radialGradient id={`${id}e`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFF6C2" />
          <stop offset="0.5" stopColor="#FFCD00" />
          <stop offset="1" stopColor="#C99400" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      {indices.map((i) => (
        <path
          key={`s${i}`}
          d={`M${i * 40} 58Q${i * 40 + 20} 101 ${i * 40 + 40} 58Z`}
          fill="#000"
          opacity="0.08"
          transform="translate(0 4)"
        />
      ))}
      {indices.map((i) => (
        <rect
          key={`f${i}`}
          x={i * 40}
          y="0"
          width="40.5"
          height="60"
          fill={i % 2 === 0 ? `url(#${id}r)` : `url(#${id}b)`}
        />
      ))}
      <rect x="0" y="0" width={ancho} height="60" fill={`url(#${id}s)`} />
      {indices.map((i) => (
        <path
          key={`c${i}`}
          d={`M${i * 40} 56Q${i * 40 + 20} 98 ${i * 40 + 40} 56Z`}
          fill={i % 2 === 0 ? `url(#${id}b)` : `url(#${id}r)`}
          stroke={`url(#${id}o)`}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      ))}
      <path d={`M0 56H${ancho}`} stroke={`url(#${id}o)`} strokeWidth="7" />
      <path d={`M0 56H${ancho}`} stroke="#C99400" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.7" />
      {Array.from({ length: franjas + 1 }, (_, i) => (
        <circle key={`b${i}`} cx={i * 40} cy="58" r="6" fill={`url(#${id}e)`} />
      ))}
    </svg>
  )
}
