import config from '../../config.js'

const c = config.colores
const COLORES = [c.rojo, c.azul, c.amarillo, c.verde, c.naranja, c.morado, c.celeste]
const GIROS = [-5, 4, -3, 5, -4, 3, -2]

// Nombre del cumpleañero con letras de colores tipo globo, borde blanco y relieve.
export default function NombreFiesta({ texto = config.cumpleanero.nombre, prefijo = '', tam = 'grande', className = '' }) {
  const letras = [...texto]
  return (
    <span className={`nombre-fiesta nombre-fiesta--${tam} ${className}`}>
      <span className="sr-only">{prefijo + texto}</span>
      {prefijo && (
        <span
          aria-hidden="true"
          className="nombre-fiesta__letra nombre-fiesta__letra--signo"
          style={{ '--c': c.rojo, '--r': '-8deg' }}
        >
          {prefijo}
        </span>
      )}
      {letras.map((letra, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="nombre-fiesta__letra"
          style={{
            '--c': COLORES[i % COLORES.length],
            '--r': `${GIROS[i % GIROS.length]}deg`,
            animationDelay: `${(i * 0.13).toFixed(2)}s`,
          }}
        >
          {letra}
        </span>
      ))}
    </span>
  )
}
