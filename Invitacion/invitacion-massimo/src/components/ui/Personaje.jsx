import { useState } from 'react'
import { motion } from 'framer-motion'
import config from '../../config.js'
import { IconoImagen } from './Iconos.jsx'

const { carpeta, espacios, mostrarEspaciosVacios } = config.imagenes

export function rutaImagen(archivo) {
  return `${carpeta}/${archivo}`
}

// Acepta GIF animado, PNG o WebP: si no existe el nombre configurado, prueba las otras extensiones.
function candidatos(archivo) {
  if (!archivo) return []
  const m = archivo.match(/^(.*)\.(gif|png|webp|jpe?g)$/i)
  const base = m ? m[1] : archivo
  return [...new Set([m ? archivo : null, `${base}.gif`, `${base}.png`, `${base}.webp`].filter(Boolean))]
}

// Espacio provisional: indica qué PNG va aquí y con qué medidas.
function EspacioProvisional({ datos }) {
  return (
    <div className="espacio-provisional" role="img" aria-label={`Espacio para imagen: ${datos.nombre}`}>
      <IconoImagen width={26} height={26} />
      <strong>{datos.nombre}</strong>
      <span className="espacio-provisional__detalle">{datos.archivo}</span>
      <span className="espacio-provisional__detalle">
        GIF o PNG · {datos.ancho} × {datos.alto} px
      </span>
    </div>
  )
}

/**
 * Imagen de Plim Plim o sus amigos: GIF animado, PNG o WebP con fondo transparente.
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
  llenar = false, // ocupa toda su caja (para imágenes de grupo anchas)
}) {
  const datos = espacios[espacio]
  const archivo = datos?.archivo ?? null
  const opciones = candidatos(archivo)
  const [intento, setIntento] = useState(0)
  const [estado, setEstado] = useState(archivo ? 'cargando' : 'vacio')

  if (!datos) return null
  const actual = opciones[intento]
  const sinImagen = !actual || estado === 'error'
  const esGif = /\.gif$/i.test(actual || '')
  if (sinImagen && !mostrarEspaciosVacios) return null

  const oculto = { opacity: 0, y: 34, scale: 0.94 }
  const visible = { opacity: 1, y: 0, scale: 1 }
  const entrada =
    mostrar === undefined
      ? { whileInView: visible, viewport: { once: true, amount: 0.2 } }
      : { animate: mostrar ? visible : oculto }

  return (
    <motion.div
      className={`personaje ${llenar ? 'personaje--llenar' : ''} ${className}`}
      style={llenar ? undefined : { aspectRatio: `${datos.ancho} / ${datos.alto}` }}
      initial={oculto}
      {...entrada}
      transition={{ type: 'spring', stiffness: 170, damping: 17, delay: retraso }}
    >
      <div className={`personaje__cuerpo ${animacion ? `anim-${animacion}` : ''}`}>
        {!sinImagen && (
          <img
            key={actual}
            src={rutaImagen(actual)}
            alt=""
            draggable="false"
            loading={prioridad ? 'eager' : 'lazy'}
            decoding="async"
            className={`personaje__img ${esGif ? 'personaje__img--gif' : ''} ${estado === 'lista' ? 'is-lista' : ''}`}
            onLoad={() => setEstado('lista')}
            onError={() => (intento + 1 < opciones.length ? setIntento(intento + 1) : setEstado('error'))}
          />
        )}
        {sinImagen && <EspacioProvisional datos={datos} />}
      </div>
      <span className="personaje__sombra" aria-hidden="true" />
    </motion.div>
  )
}
