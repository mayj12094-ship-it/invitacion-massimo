import { P } from '../../lib/color.js'

// Arcoíris de bandas suaves (los extremos se esconden detrás de nubes).
export default function Arcoiris({ className = '', style }) {
  const bandas = [P.rojo, P.naranja, P.amarillo, P.verde, P.azul, '#7B61D1']
  return (
    <svg className={className} style={style} viewBox="0 0 320 168" aria-hidden="true" focusable="false">
      {bandas.map((color, i) => {
        const r = 150 - i * 15
        return (
          <path
            key={i}
            d={`M${160 - r} 166A${r} ${r} 0 0 1 ${160 + r} 166`}
            fill="none"
            stroke={color}
            strokeWidth="15.6"
          />
        )
      })}
      <path d="M17 166A143 143 0 0 1 303 166" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.35" />
    </svg>
  )
}
