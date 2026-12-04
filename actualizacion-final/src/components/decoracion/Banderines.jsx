import { P, aclarar } from '../../lib/color.js'

// Guirnalda de banderines que sigue una curva (p0 → p2, con p1 como punto de control).
export default function Banderines({
  cantidad = 9,
  ancho = 400,
  caida = 40,
  alto,
  p0,
  p1,
  p2,
  colores = [P.rojo, P.amarillo, P.azul, P.verde],
  className = '',
  style,
}) {
  const a = p0 ?? [0, 6]
  const b = p1 ?? [ancho / 2, 6 + caida * 2]
  const z = p2 ?? [ancho, 6]
  const altoVista = alto ?? caida + 52
  const punto = (t) => [
    (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * b[0] + t ** 2 * z[0],
    (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * b[1] + t ** 2 * z[1],
  ]
  const angulo = (t) => {
    const dx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (z[0] - b[0])
    const dy = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (z[1] - b[1])
    let g = (Math.atan2(dy, dx) * 180) / Math.PI
    // Las banderas siempre cuelgan hacia abajo, sin importar el sentido de la cuerda.
    if (g > 90) g -= 180
    if (g < -90) g += 180
    return g
  }
  const banderas = Array.from({ length: cantidad }, (_, i) => {
    const t = (i + 0.5) / cantidad
    const [x, y] = punto(t)
    return { x, y, g: angulo(t), color: colores[i % colores.length] }
  })
  return (
    <svg
      className={className}
      style={style}
      width="100%"
      viewBox={`0 0 ${ancho} ${altoVista}`}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <path d={`M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${z[0]} ${z[1]}`} fill="none" stroke={P.cafe} strokeWidth="2.4" />
      {banderas.map((f, i) => (
        <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${f.g.toFixed(1)})`}>
          <path d="M-15 1 15 1 0 31z" fill={f.color} stroke={f.color} strokeWidth="3" strokeLinejoin="round" />
          <path d="M0 1 15 1 0 31z" fill="#000" opacity="0.1" />
          <path d="M-10.5 4h7l-3.6 9z" fill={aclarar(f.color, 0.7)} opacity="0.6" />
          <circle cx="0" cy="1.5" r="2.2" fill={P.cafe} />
        </g>
      ))}
    </svg>
  )
}
