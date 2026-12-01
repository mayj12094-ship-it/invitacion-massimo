import { useState } from 'react'
import { motion } from 'framer-motion'
import config from '../../config.js'
import { IconoImagen } from './Iconos.jsx'

const { carpeta, espacios, mostrarEspaciosVacios } = config.imagenes

export function rutaImagen(archivo) {
  return `${carpeta}/${archivo}`
}

// Espacio provisional: indica qué PNG va aquí y con qué medidas.
function EspacioProvisional({ datos }) {
  return (
    <div className="espacio-provisional" role="img" aria-label={`Espacio para imagen: ${datos.nombre}`}>
      <IconoImagen width={26} height={26} />
      <strong>{datos.nombre}</strong>
      <span className="espacio-provisional__detalle">{datos.archivo}</span>
      <span className="espacio-provisional__detalle">
        PNG · {datos.ancho} × {datos.alto} px
      </span>
    </div>
  )
}

/**
 * Imagen de Plim Plim o sus amigos (PNG con fondo transparente).
 * Reserva el espacio con la proporción recomendada para que nada salte al cargar.
 * animacion: 'flotar' | 'mecer' | 'saltar' | null
 */
export default function Personaje({
  espacio,
  className = '',
  animacion = 'flotar',
  prioridad = false,
  retraso = 0,
  mostrar, // opcional: controla la entrada (por ejemplo, al abrir la tarjeta)
}) {
  const datos = espacios[espacio]
  const archivo = datos?.archivo ?? null
  const [estado, setEstado] = useState(archivo ? 'cargando' : 'vacio')

  if (!datos) return null
  const sinImagen = !archivo || estado === 'error'
  if (sinImagen && !mostrarEspaciosVacios) return null

  const oculto = { opacity: 0, y: 34, scale: 0.94 }
  const visible = { opacity: 1, y: 0, scale: 1 }
  const entrada =
    mostrar === undefined
      ? { whileInView: visible, viewport: { once: true, amount: 0.2 } }
      : { animate: mostrar ? visible : oculto }

  return (
    <motion.div
      className={`personaje ${className}`}
      style={{ aspectRatio: `${datos.ancho} / ${datos.alto}` }}
      initial={oculto}
      {...entrada}
      transition={{ type: 'spring', stiffness: 170, damping: 17, delay: retraso }}
    >
      <div className={`personaje__cuerpo ${animacion ? `anim-${animacion}` : ''}`}>
        {!sinImagen && (
          <img
            src={rutaImagen(archivo)}
            alt=""
            draggable="false"
            loading={prioridad ? 'eager' : 'lazy'}
            decoding="async"
            className={`personaje__img ${estado === 'lista' ? 'is-lista' : ''}`}
            onLoad={() => setEstado('lista')}
            onError={() => setEstado('error')}
          />
        )}
        {sinImagen && <EspacioProvisional datos={datos} />}
      </div>
      <span className="personaje__sombra" aria-hidden="true" />
    </motion.div>
  )
}
