import { useId } from 'react'
import { P, idSvg, oscurecer } from '../../lib/color.js'

// Mapa ilustrado (decorativo) con un pin que late sobre la avenida.
export default function MapaIlustrado({ className = '', style }) {
  const id = idSvg(useId())
  const manzanas = [
    [8, 8, 90, 56, P.fondoAmarillo],
    [124, 8, 96, 56, P.fondoRosa],
    [244, 8, 68, 56, P.fondoAmarillo],
    [8, 90, 90, 44, P.fondoCeleste],
    [244, 90, 68, 44, P.fondoAmarillo],
    [8, 158, 90, 34, P.fondoAmarillo],
    [124, 158, 96, 34, P.fondoAmarillo],
    [244, 158, 68, 34, P.fondoRosa],
  ]
  return (
    <svg className={className} style={style} viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}pin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F04A4C" />
          <stop offset="1" stopColor={oscurecer(P.rojo, 0.12)} />
        </linearGradient>
        <clipPath id={`${id}marco`}>
          <rect width="320" height="200" rx="22" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}marco)`}>
        <rect width="320" height="200" fill={P.fondoVerde} />
        {manzanas.map(([x, y, w, h, c], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="9" fill={c} />
        ))}
        {/* Parque */}
        <rect x="124" y="90" width="96" height="44" rx="10" fill="#CFE8B4" />
        <g fill={P.verde}>
          <circle cx="142" cy="108" r="8" />
          <circle cx="160" cy="118" r="7" />
          <circle cx="200" cy="106" r="9" />
        </g>
        <ellipse cx="182" cy="122" rx="11" ry="5" fill="#BFE6F7" />
        {/* Edificios pequeños */}
        <g opacity="0.9">
          <rect x="20" y="20" width="22" height="30" rx="4" fill="#FFE0BD" />
          <rect x="50" y="28" width="30" height="22" rx="4" fill="#C9ECFA" />
          <rect x="138" y="22" width="26" height="28" rx="4" fill="#FFFFFF" />
          <rect x="258" y="20" width="40" height="30" rx="4" fill="#FFE0BD" />
          <rect x="20" y="168" width="34" height="16" rx="4" fill="#FFE0BD" />
          <rect x="258" y="100" width="40" height="24" rx="4" fill="#C9ECFA" />
        </g>
        {/* Calles */}
        <g fill="#FFFFFF">
          <rect x="0" y="70" width="320" height="14" />
          <rect x="0" y="140" width="320" height="12" />
          <rect x="104" y="0" width="14" height="200" />
          <rect x="226" y="0" width="12" height="200" />
        </g>
        {/* Avenida principal */}
        <path d="M-12 186L332 38" stroke="#F5C400" strokeWidth="24" />
        <path d="M-12 186L332 38" stroke="#FFE680" strokeWidth="19" />
        <path d="M-12 186L332 38" stroke="#fff" strokeWidth="2" strokeDasharray="9 8" />
      </g>
      <rect x="1" y="1" width="318" height="198" rx="21" fill="none" stroke="#E6DCC8" strokeWidth="2" />

      {/* Pin */}
      <g transform="translate(176 106)">
        <ellipse cx="0" cy="2" rx="11" ry="4" fill="#000" opacity="0.2" />
        <circle className="pin-pulso" cx="0" cy="0" r="14" fill={P.rojo} opacity="0.35" />
        <g className="pin-salto">
          <path d="M0 0C-3-5-21-19-21-33a21 21 0 1 1 42 0C21-19 3-5 0 0z" fill={`url(#${id}pin)`} />
          <circle cx="0" cy="-33" r="9.5" fill="#fff" />
          <path
            d="m0-40.5 2.2 4.6 5 .6-3.7 3.4 1 5L0-29.4l-4.5 2.5 1-5-3.7-3.4 5-.6z"
            fill={P.amarillo}
            stroke="#E3A12A"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  )
}
