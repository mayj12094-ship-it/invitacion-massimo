import { P } from '../../lib/color.js'

// Serpentina rizada de fiesta.
export default function Serpentina({ color = P.azul, tam = 34, className = '', style }) {
  const d = 'M8 4c14 0 18 10 8 14S4 32 18 34s14 12 4 16-12 10 0 12'
  return (
    <svg
      className={className}
      style={style}
      width={tam}
      height={tam * 1.6}
      viewBox="0 0 40 64"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d={d}
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.45"
        transform="translate(-1.2 -1.2)"
      />
    </svg>
  )
}
