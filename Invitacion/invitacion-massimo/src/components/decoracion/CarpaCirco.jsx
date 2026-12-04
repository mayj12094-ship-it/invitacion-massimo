import { useId } from 'react'
import { P, idSvg, oscurecer } from '../../lib/color.js'

// Carpa de circo con techo a franjas, cenefa, entrada con cortinas y banderines.
const base = (t) => [
  (1 - t) ** 2 * 28 + 2 * (1 - t) * t * 160 + t ** 2 * 292,
  (1 - t) ** 2 * 150 + 2 * (1 - t) * t * 180 + t ** 2 * 150,
]

export default function CarpaCirco({ className = '', style }) {
  const id = idSvg(useId())
  const cunias = Array.from({ length: 8 }, (_, k) => {
    const x1 = -40 + k * 50
    return `M160 38L${x1} 210L${x1 + 50} 210Z`
  })
  const festones = Array.from({ length: 11 }, (_, i) => {
    const [ax, ay] = base(i / 11)
    const [bx, by] = base((i + 1) / 11)
    const cx = (ax + bx) / 2
    const cy = (ay + by) / 2 + 17
    return { d: `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}Z`, i }
  })
  const techo = 'M160 38C131 80 82 125 28 150Q160 180 292 150C238 125 189 80 160 38Z'
  const cuerpo = 'M52 150H268V246Q160 262 52 246Z'
  return (
    <svg className={className} style={style} viewBox="0 0 320 272" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}t`}>
          <path d={techo} />
        </clipPath>
        <clipPath id={`${id}c`}>
          <path d={cuerpo} />
        </clipPath>
        <linearGradient id={`${id}cil`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id={`${id}brillo`} cx="0.38" cy="0.25" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}entrada`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={oscurecer(P.marino, 0.45)} />
          <stop offset="1" stopColor={P.marino} />
        </linearGradient>
        <linearGradient id={`${id}oro`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="1" stopColor="#D9A000" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="258" rx="138" ry="9" fill="#2E6B22" opacity="0.22" />

      {/* Banderines laterales */}
      <path d="M28 150V118" stroke="#9B6B35" strokeWidth="2.5" />
      <path d="M28 119l18 6-18 6z" fill={P.azul} />
      <path d="M292 150V118" stroke="#9B6B35" strokeWidth="2.5" />
      <path d="M292 119l-18 6 18 6z" fill={P.amarillo} />

      {/* Cuerpo a franjas */}
      <g clipPath={`url(#${id}c)`}>
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={52 + i * 27} y="140" width="27.5" height="130" fill={i % 2 ? '#FFFFFF' : P.rojo} />
        ))}
        <rect x="52" y="140" width="216" height="130" fill={`url(#${id}cil)`} />
      </g>

      {/* Entrada */}
      <path d="M130 252V196Q160 158 190 196V252Z" fill={`url(#${id}entrada)`} />
      <path d="M130 252V196Q160 158 190 196V252" fill="none" stroke={`url(#${id}oro)`} strokeWidth="4" />
      <path d="M130 252V196q8-14 20-20-10 32-3 76z" fill={oscurecer(P.rojo, 0.05)} />
      <path d="M190 252V196q-8-14-20-20 10 32 3 76z" fill={oscurecer(P.rojo, 0.05)} />
      <circle cx="140.5" cy="215" r="3.4" fill="#FFCD00" />
      <circle cx="179.5" cy="215" r="3.4" fill="#FFCD00" />

      {/* Techo a franjas que convergen en la punta */}
      <g clipPath={`url(#${id}t)`}>
        {cunias.map((d, k) => (
          <path key={k} d={d} fill={k % 2 ? '#FFFFFF' : P.rojo} />
        ))}
        <path d={techo} fill={`url(#${id}brillo)`} />
      </g>

      {/* Cenefa del techo */}
      {festones.map(({ d, i }) => (
        <path
          key={i}
          d={d}
          fill={i % 2 ? P.azul : P.amarillo}
          stroke={`url(#${id}oro)`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      ))}
      <path d="M28 150Q160 180 292 150" fill="none" stroke={`url(#${id}oro)`} strokeWidth="5" strokeLinecap="round" />

      {/* Mástil y bandera */}
      <path d="M160 40V9" stroke="#9B6B35" strokeWidth="3" strokeLinecap="round" />
      <path d="M161 10q11-5 23 1-12 4-23 12z" fill={P.rojo} />
      <circle cx="160" cy="8" r="3.6" fill="#FFCD00" />
    </svg>
  )
}
