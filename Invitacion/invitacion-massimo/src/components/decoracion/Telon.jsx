import { useId } from 'react'
import { idSvg } from '../../lib/color.js'

// Telón rojo de circo recogido con un cordón dorado (solo en pantallas anchas).
export default function Telon({ lado = 'izq' }) {
  const id = idSvg(useId())
  return (
    <svg
      className={`telon telon--${lado}`}
      viewBox="0 0 200 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}p`} x1="0" x2="34" y1="0" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">
          <stop offset="0" stopColor="#8E0F12" />
          <stop offset="0.3" stopColor="#C41A1D" />
          <stop offset="0.55" stopColor="#F04A4C" />
          <stop offset="0.8" stopColor="#C41A1D" />
          <stop offset="1" stopColor="#8E0F12" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="1" stopColor="#D9A000" />
        </linearGradient>
      </defs>
      <path d="M0 0H200C192 230 150 470 66 630C112 760 170 880 196 1000H0Z" fill={`url(#${id}p)`} />
      <path d="M0 0H200C192 230 150 470 66 630C112 760 170 880 196 1000H0Z" fill={`url(#${id}s)`} />
      <rect x="0" y="0" width="200" height="38" fill="#B0161A" />
      <rect x="0" y="34" width="200" height="7" fill={`url(#${id}o)`} />
      <rect x="20" y="612" width="70" height="20" rx="10" fill={`url(#${id}o)`} transform="rotate(-18 55 622)" />
      <path d="M76 628l8 54" stroke="#D9A000" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="85" cy="690" rx="9" ry="14" fill={`url(#${id}o)`} />
    </svg>
  )
}
