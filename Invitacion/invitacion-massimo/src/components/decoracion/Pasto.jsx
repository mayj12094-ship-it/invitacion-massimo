import { useId } from 'react'
import { P, idSvg } from '../../lib/color.js'

// Pedestal de circo (tambor) con franjas y aros dorados.
function Pedestal({ cx, id }) {
  const izq = cx - 27
  return (
    <g>
      <ellipse cx={cx} cy="88" rx="30" ry="5" fill="#2E7D32" opacity="0.25" />
      <clipPath id={`${id}p${cx}`}>
        <path d={`M${izq} 60H${cx + 27}V84A27 8 0 0 1 ${izq} 84Z`} />
      </clipPath>
      <g clipPath={`url(#${id}p${cx})`}>
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={izq + i * 9} y="56" width="9.2" height="40" fill={i % 2 ? '#FFFFFF' : P.rojo} />
        ))}
        <rect x={izq} y="56" width="54" height="40" fill={`url(#${id}cil)`} />
      </g>
      <path d={`M${izq} 84A27 8 0 0 0 ${cx + 27} 84`} fill="none" stroke="#E6A800" strokeWidth="3" />
      <ellipse cx={cx} cy="60" rx="27" ry="8" fill={P.celeste} stroke="#E6A800" strokeWidth="3" />
      <ellipse cx={cx - 4} cy="58.5" rx="15" ry="3.6" fill="#fff" opacity="0.45" />
    </g>
  )
}

// Suelo de pasto con colinas, arbustos, flores y pedestales opcionales.
export default function Pasto({ pedestales = true, className = '', style }) {
  const id = idSvg(useId())
  const flores = [
    [104, 114],
    [178, 126],
    [252, 108],
    [300, 124],
    [140, 132],
  ]
  return (
    <svg
      className={className}
      style={style}
      width="100%"
      viewBox="0 0 400 150"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE08E" />
          <stop offset="1" stopColor="#8BC34A" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9DD164" />
          <stop offset="1" stopColor="#4CAF50" />
        </linearGradient>
        <linearGradient id={`${id}cil`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.22" />
          <stop offset="0.4" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <path d="M0 62C60 40 130 40 200 52S330 50 400 40V150H0Z" fill={`url(#${id}a)`} />
      <g fill="#5DAE4C">
        <circle cx="10" cy="64" r="18" />
        <circle cx="36" cy="57" r="15" />
        <circle cx="388" cy="52" r="18" />
        <circle cx="364" cy="60" r="13" />
      </g>
      <g fill="#A5D46A" opacity="0.9">
        <circle cx="6" cy="58" r="8" />
        <circle cx="32" cy="51" r="7" />
        <circle cx="383" cy="46" r="8" />
      </g>

      {pedestales && <Pedestal cx={62} id={id} />}
      {pedestales && <Pedestal cx={338} id={id} />}

      <path d="M0 96C70 78 160 80 230 90S340 88 400 80V150H0Z" fill={`url(#${id}b)`} />
      <g fill="#3F9A44">
        <circle cx="4" cy="110" r="28" />
        <circle cx="36" cy="124" r="20" />
        <circle cx="398" cy="104" r="28" />
        <circle cx="366" cy="122" r="19" />
      </g>
      <g fill="#8BC34A" opacity="0.85">
        <circle cx="-2" cy="100" r="12" />
        <circle cx="31" cy="116" r="9" />
        <circle cx="392" cy="94" r="12" />
        <circle cx="361" cy="114" r="8" />
      </g>
      <g stroke="#3F9A44" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M86 98l3-7 2 7M214 92l2-6 3 6M316 96l3-7 2 7M150 104l2-6 3 6" />
      </g>
      {flores.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.4" fill="#fff" />
          <circle cx={x} cy={y} r="1.5" fill={P.amarillo} />
        </g>
      ))}
    </svg>
  )
}
